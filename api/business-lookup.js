const clip=(v,n=250)=>typeof v==='string'?v.trim().slice(0,n):'';
const webUrl=(v)=>{try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
const segment=(t)=>{
 const s=String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const rules=[['saude',/medic|dent|clinica|hospital|farmac|health|doctor|physio/],['alimentacao',/restaur|cafe|padaria|pizz|food|bakery/],['educacao',/escola|school|curso|educa|univers/],['tecnologia',/software|tecnolog|technology|informat/],['marketing',/marketing|publicidade|advertis/],['consultoria',/consult/],['comercio',/loja|store|shop|comercio|mercado/],['servicos',/service|servico|repar|oficina|salao|salon/]];
 return rules.find(([,r])=>r.test(s))?.[0]||'';
};
function normalize(p,query){
 const name=clip(p.title||p.name,180); if(!name)return null;
 const address=clip(p.address,350),category=clip(p.type||p.category||p.types?.[0],120);
 const placeId=clip(p.placeId||p.place_id,200),cid=String(p.cid||p.data_cid||'');
 const url=placeId?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+' '+address)+'&query_place_id='+encodeURIComponent(placeId):/^\d{4,25}$/.test(cid)?'https://www.google.com/maps?cid='+cid:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+' '+(address||query));
 const match=address.match(/(?:,|\s-\s)\s*([^,–]+?)\s*-\s*(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)(?:[,\s]|$)/i);
 return {name,address,category,segment:segment(category),city:match?match[1].trim():'',state:match?match[2].toUpperCase():'',phone:clip(p.phoneNumber||p.phone,50),website:webUrl(p.website),google_business_url:url,hours:typeof p.hours==='string'?clip(p.hours,300):'',rating:typeof p.rating==='number'&&p.rating>=0&&p.rating<=5?p.rating:null};
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Método não permitido.'});
 const token=req.headers.authorization;
 if(typeof token!=='string'||!token.startsWith('Bearer '))return res.status(401).json({error:'Entre na comunidade para pesquisar.'});
 const base=process.env.VITE_SUPABASE_URL,key=process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
 if(!base||!key)return res.status(503).json({error:'Serviço temporariamente indisponível.'});
 const headers={Authorization:token,apikey:key,'Content-Type':'application/json'};
 try {
 const member=await fetch(base+'/rest/v1/rpc/current_member',{method:'POST',headers,body:'{}',signal:AbortSignal.timeout(8000)});
 if(!member.ok||!(await member.json())?.email)return res.status(401).json({error:'Entre com uma conta confirmada.'});
 const name=clip(req.body?.name,150),city=clip(req.body?.city,100),state=clip(req.body?.state,2).toUpperCase();
 if(name.length<3||city.length<2||!/^([A-Z]{2})?$/.test(state))return res.status(400).json({error:'Informe nome da empresa e cidade.'});
 const serper=process.env.SERPER_API_KEY,serpapi=process.env.SERPAPI_API_KEY;
 if(!serper&&!serpapi)return res.status(503).json({error:'A pesquisa automática ainda não está disponível. Você pode preencher os dados manualmente.',code:'provider_unconfigured'});
 const quota=await fetch(base+'/rest/v1/rpc/reserve_business_lookup',{method:'POST',headers,body:'{}',signal:AbortSignal.timeout(8000)});
 if(!quota.ok||await quota.json()!==true)return res.status(429).json({error:'Limite de pesquisas atingido. Tente novamente amanhã ou cadastre manualmente.'});
 const q=[name,city,state,'Brasil'].filter(Boolean).join(' ');
 let results,source;
 if(serper){
 const r=await fetch('https://google.serper.dev/places',{method:'POST',headers:{'X-API-KEY':serper,'Content-Type':'application/json'},body:JSON.stringify({q,gl:'br',hl:'pt-br'}),signal:AbortSignal.timeout(12000)});
 if(r.ok){const j=await r.json();if(Array.isArray(j.places)){results=j.places;source='Serper';}}
 }
 if(!results&&serpapi){
 const params=new URLSearchParams({engine:'google_maps',type:'search',q,hl:'pt-br',gl:'br',api_key:serpapi});
 const r=await fetch('https://serpapi.com/search.json?'+params,{signal:AbortSignal.timeout(12000)});
 if(r.ok){const j=await r.json();if(Array.isArray(j.local_results)||j.place_results){results=j.local_results||[j.place_results];source='SerpAPI';}}
 }
 if(!results)return res.status(502).json({error:'A pesquisa não respondeu. Tente novamente ou preencha manualmente.'});
 return res.status(200).json({results:results.slice(0,5).map(p=>normalize(p,q)).filter(Boolean),source});
 }catch{return res.status(502).json({error:'Não foi possível pesquisar agora. Tente novamente.'})}
}


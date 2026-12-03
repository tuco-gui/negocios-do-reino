export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Método não permitido'});
 const {version,book,chapter}=req.query;
 if(!/^(nvi|acf|ra)$/.test(version)||!/^([1-3]?[a-z]{1,5})$/.test(book)||!/^\d{1,3}$/.test(chapter)||Number(chapter)<1||Number(chapter)>150)return res.status(400).json({error:'Referência inválida'});
 const token=process.env.BIBLE_API_TOKEN;
 if(!token)return res.status(503).json({error:'Serviço bíblico não configurado'});
 const upstream=await fetch('https://www.abibliadigital.com.br/api/verses/'+version+'/'+book+'/'+chapter,{headers:{Authorization:'Bearer '+token}});
 if(!upstream.ok)return res.status(502).json({error:'Não foi possível consultar o capítulo'});
 res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=604800');
 return res.status(200).json(await upstream.json());
}

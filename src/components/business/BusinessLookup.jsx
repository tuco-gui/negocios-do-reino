import React,{useState} from 'react';
import {supabase} from '@/api/communityClient';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {MapPin,Search,ExternalLink,Check,Loader2} from 'lucide-react';

export default function BusinessLookup({formData,onImport}){
 const [name,setName]=useState(''),[city,setCity]=useState(''),[state,setState]=useState(''),[busy,setBusy]=useState(false),[results,setResults]=useState([]),[selected,setSelected]=useState(null),[message,setMessage]=useState(''),[searched,setSearched]=useState(false),[usePhone,setUsePhone]=useState(false),[approved,setApproved]=useState(false);
 const company=name||formData.name||'',town=city||formData.city||'',uf=state||formData.state||'';
 const search=async()=>{
 setBusy(true);setMessage('');setResults([]);setSelected(null);setSearched(false);setApproved(false);
 try{const {data:{session}}=await supabase.auth.getSession();if(!session)throw Error('Entre na comunidade para pesquisar.');
 const r=await fetch('/api/business-lookup',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({name:company,city:town,state:uf})});
 const data=await r.json();if(!r.ok)throw Error(data.error||'Não foi possível pesquisar.');
 setResults(data.results||[]);setSearched(true);
 }catch(e){setMessage(e.message)}finally{setBusy(false)}
 };
 const apply=()=>{
 if(!selected||!approved)return;
 const candidate={name:selected.name,address:selected.address,city:selected.city||town,state:selected.state||uf,website:selected.website,segment:selected.segment,google_business_url:selected.google_business_url,operating_hours:selected.hours,...(usePhone?{whatsapp:selected.phone}:{})};
 const patch={};for(const [key,value] of Object.entries(candidate)){if(value&&!formData[key])patch[key]=value;}
 onImport(patch);setSelected(null);setResults([]);setSearched(false);setMessage('Dados disponíveis preenchidos. Revise o cadastro e clique em Salvar Negócio.');
 };
 return <section className="rounded-xl border border-stone-200 bg-white p-5 mb-6" aria-label="Importar empresa do Google">
 <div className="flex gap-3 items-start mb-4"><div className="rounded-lg bg-amber-50 text-amber-800 p-2.5"><MapPin className="w-5 h-5"/></div><div><h2 className="text-base font-semibold text-slate-900">Importar empresa do Google</h2><p className="text-sm text-slate-500">Encontre seu estabelecimento e complete os campos ainda vazios. Não é necessário conectar sua conta Google.</p></div></div>
 <div className="grid sm:grid-cols-[1fr_1fr_80px] gap-3"><div><label className="text-xs font-medium text-slate-600" htmlFor="lookup-name">Nome da empresa</label><Input id="lookup-name" value={company} onChange={e=>setName(e.target.value)} maxLength={150} placeholder="Nome da empresa"/></div><div><label className="text-xs font-medium text-slate-600" htmlFor="lookup-city">Cidade</label><Input id="lookup-city" value={town} onChange={e=>setCity(e.target.value)} maxLength={100} placeholder="Cidade"/></div><div><label className="text-xs font-medium text-slate-600" htmlFor="lookup-state">UF</label><Input id="lookup-state" value={uf} onChange={e=>setState(e.target.value.toUpperCase())} maxLength={2} placeholder="SP"/></div></div>
 <div className="flex gap-3 flex-wrap mt-4"><Button type="button" onClick={search} disabled={busy||company.trim().length<3||town.trim().length<2} className="bg-amber-700 hover:bg-amber-800">{busy?<Loader2 className="w-4 h-4 mr-2 animate-spin"/>:<Search className="w-4 h-4 mr-2"/>}Buscar no Google</Button><a className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:underline" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([company,town,uf].filter(Boolean).join(' ')||'empresas')} target="_blank" rel="noopener noreferrer">Abrir Google Maps <ExternalLink className="w-3.5 h-3.5"/></a></div>
 {message&&<p role="status" className="text-sm text-slate-700 mt-3">{message}</p>}
 {searched&&!results.length&&<p className="text-sm mt-3 text-slate-500">Nenhuma empresa encontrada. Confira o nome e a cidade.</p>}
 {results.length>0&&<div className="mt-4 space-y-2"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Selecione sua empresa · fonte Google Maps</p>{results.map((p,i)=><button key={i} type="button" onClick={()=>{setSelected(p);setApproved(false);setUsePhone(false)}} className={'w-full text-left border rounded-lg p-3 '+(selected===p?'border-amber-600 bg-amber-50':'border-slate-200 hover:bg-slate-50')}><span className="flex justify-between gap-3"><strong className="text-sm">{p.name}</strong>{selected===p&&<Check className="w-4 h-4 text-amber-700"/>}</span><span className="block text-xs text-slate-600">{p.address||p.category}</span>{p.phone&&<span className="block text-xs text-slate-500">{p.phone}</span>}</button>)}</div>}
 {selected&&<div className="mt-4 p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-3"><p className="text-sm font-semibold">Revisar dados da empresa</p><dl className="text-sm text-slate-600 space-y-1">{[['Nome',selected.name],['Endereço',selected.address],['Cidade / UF',[selected.city||town,selected.state||uf].filter(Boolean).join(' / ')],['Categoria',selected.category],['Site',selected.website],['Telefone',selected.phone],['Horário',selected.hours]].filter(([,v])=>v).map(([k,v])=><div key={k}><dt className="inline font-medium">{k}: </dt><dd className="inline break-all">{v}</dd></div>)}</dl>{selected.phone&&<label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={usePhone} onChange={e=>setUsePhone(e.target.checked)} className="mt-1"/>Confirmo que o telefone também é WhatsApp.</label>}<label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)} className="mt-1"/>Esta é minha empresa e confirmo os dados selecionados.</label><Button type="button" disabled={!approved} onClick={apply} className="bg-amber-700 hover:bg-amber-800">Preencher cadastro</Button></div>}
 </section>
}


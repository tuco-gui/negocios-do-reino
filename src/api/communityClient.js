import { createClient } from '@supabase/supabase-js';
export const supabase=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
const unwrap=({data,error})=>{if(error)throw new Error(error.message);return data};
const rpc=async(name,args)=>unwrap(await supabase.rpc(name,args));
const invoke=async(name,body)=>{const {data,error}=await supabase.functions.invoke(name,{body});if(error)throw new Error(data?.error||error.message);if(data?.error)throw new Error(data.error);return data};
const safeReturn=(url)=>{try{const u=new URL(url||'/Dashboard',location.origin);return u.origin===location.origin?u.pathname+u.search+u.hash:'/Dashboard'}catch{return '/Dashboard'}};
async function getMember(){const {data:{session}}=await supabase.auth.getSession();if(!session)throw Error('Faça login para continuar.');const member=await rpc('current_member');if(!member)throw Error('Confirme seu e-mail para acessar.');return member}
const auth={me:getMember,isAuthenticated:async()=>{try{await getMember();return true}catch{return false}},redirectToLogin:(from=location.href)=>{location.assign('/login?from='+encodeURIComponent(safeReturn(from)))},logout:async()=>{await supabase.auth.signOut();location.assign('/')}};
const users={avatars:()=>rpc('member_avatars'),invite:email=>invoke('community-admin',{action:'invite',email}),list:()=>rpc('member_directory'),update:(id,values)=>invoke('community-admin',{action:'update',id,values}),delete:id=>invoke('community-admin',{action:'delete',id})};
const entity=(name)=>{
 if(name==='User')return users;
 const query=(criteria={},sort,limit=1000)=>{
 let q=supabase.from(name).select('*');for(const [key,value] of Object.entries(criteria||{})){if(value===undefined)return null;if(value===null)q=q.is(key,null);else if(Array.isArray(value))q=q.in(key,value);else if(typeof value==='object'){for(const [op,v] of Object.entries(value)){const method={'$in':'in','$gt':'gt','$gte':'gte','$lt':'lt','$lte':'lte','$ne':'neq'}[op];if(!method)throw Error('Filtro não suportado: '+op);q=q[method](key,v)}}else q=q.eq(key,value)}
 if(sort)q=q.order(sort.replace(/^-/,'') ,{ascending:!sort.startsWith('-')});return q.limit(Math.min(limit||1000,1000));};
 return {filter:async(criteria,sort,limit)=>{const q=query(criteria,sort,limit);return q?unwrap(await q):[]},list:async(sort,limit)=>unwrap(await query({},sort,limit)),create:async(values)=>{const q=supabase.from(name).insert(values);if(name==='EbookLead') {unwrap(await q);return values;}return unwrap(await q.select().single())},update:async(id,values)=>unwrap(await supabase.from(name).update(values).eq('id',id).select().single()),delete:async(id)=>{unwrap(await supabase.from(name).delete().eq('id',id));return true}};
};
const entities=new Proxy({}, {get:(_,name)=>entity(name)});
const upload=async({file})=>{const {data:{user}}=await supabase.auth.getUser();if(!user)throw Error('Faça login para enviar arquivos.');const path=user.id+'/'+crypto.randomUUID()+'-'+file.name.normalize('NFD').replace(/[^a-zA-Z0-9._-]/g,'_');unwrap(await supabase.storage.from('community-media').upload(path,file,{contentType:file.type||undefined}));return {file_url:supabase.storage.from('community-media').getPublicUrl(path).data.publicUrl}};
export const community={entities,auth,users,integrations:{Core:{UploadFile:upload,InvokeLLM:body=>invoke('community-ai',{action:'text',...body}),GenerateImage:body=>invoke('community-ai',{action:'image',...body})}},appLogs:{logUserInApp:async()=>{}}};
export { safeReturn };


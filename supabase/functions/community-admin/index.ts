import {createClient} from 'npm:@supabase/supabase-js@2.95.3';
const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Content-Type':'application/json'};
const response=(body:unknown,status=200)=>new Response(JSON.stringify(body),{headers,status});
Deno.serve(async(req)=>{
 if(req.method==='OPTIONS')return new Response(null,{headers});
 if(req.method!=='POST')return response({error:'Método não permitido'},405);
 const auth=req.headers.get('Authorization');if(!auth?.startsWith('Bearer '))return response({error:'Sessão necessária'},401);
 const client=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:auth}},auth:{persistSession:false}});
 const {data:caller,error}=await client.rpc('current_member');if(error||caller?.role!=='admin')return response({error:'Acesso restrito a administradores'},403);
 const service=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false}});
 try{
 const {action,email,id,values}=await req.json();
 if(action==='invite'){
 if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email))return response({error:'E-mail inválido'},400);
 const {error}=await service.auth.admin.inviteUserByEmail(email.toLowerCase(),{redirectTo:'https://negocios-do-reino.vercel.app/login?recover=1'});if(error)throw error;return response({ok:true});
 }
 if(!['update','delete'].includes(action)||typeof id!=='string')return response({error:'Operação inválida'},400);
 if(id===caller.id)return response({error:'Conta administrativa protegida'},403);
 if(!/^[0-9a-f-]{36}$/i.test(id)){
 const {data,error}=await client.rpc('admin_legacy_account',{target_id:id,action,new_name:values?.full_name??null,new_email:values?.email??null});if(error)throw error;if(!data)return response({error:'Conta não encontrada'},404);return response(data);
 }
 const {data:target,error:targetError}=await service.auth.admin.getUserById(id);if(targetError||!target.user)return response({error:'Conta não encontrada'},404);
 if(target.user.email?.toLowerCase()===caller.email.toLowerCase())return response({error:'Conta administrativa protegida'},403);
 if(action==='delete'){
 const {error}=await service.auth.admin.updateUserById(id,{ban_duration:'876000h'});if(error)throw error;return response({ok:true});
 }
 if(values?.email&&values.email.toLowerCase()!==target.user.email?.toLowerCase())return response({error:'O próprio usuário deve confirmar a mudança de e-mail'},400);
 const {error:updateError}=await service.auth.admin.updateUserById(id,{user_metadata:{...target.user.user_metadata,full_name:String(values?.full_name??'').slice(0,200)}});if(updateError)throw updateError;return response({ok:true});
 }catch(e){return response({error:e instanceof Error?e.message:'Falha ao administrar usuário'},400)}
});

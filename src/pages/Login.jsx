import React,{useState,useEffect} from 'react';
import {supabase,safeReturn} from '@/api/communityClient';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import Logo from '@/components/ui/Logo';
export default function Login(){
 const [mode,setMode]=useState(location.pathname.toLowerCase()==='/register'?'register':'login'),[email,setEmail]=useState(''),[name,setName]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState('');
 const from=safeReturn(new URLSearchParams(location.search).get('from'));
 useEffect(()=>{const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(event==='PASSWORD_RECOVERY')setMode('recovery');else if(event==='SIGNED_IN'&&session&&!location.hash.includes('type=recovery')&&!new URLSearchParams(location.search).has('recover'))location.replace(from)});return()=>subscription.unsubscribe()},[from]);
 const submit=async(e)=>{e.preventDefault();setBusy(true);setMessage('');setError('');try{
 let r;
 if(mode==='login'){r=await supabase.auth.signInWithPassword({email:email.trim().toLowerCase(),password});if(!r.error)location.replace(from)}
 else if(mode==='register'){r=await supabase.auth.signUp({email:email.trim().toLowerCase(),password,options:{data:{full_name:name.trim()},emailRedirectTo:location.origin+'/login'}});if(!r.error)setMessage('Confira sua caixa de entrada para confirmar o cadastro.')}
 else if(mode==='reset'){r=await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(),{redirectTo:location.origin+'/login?recover=1'});if(!r.error)setMessage('Se houver uma conta ativa, enviaremos as instruções de recuperação.')}
 else {r=await supabase.auth.updateUser({password});if(!r.error)location.replace('/Dashboard')}
 if(r?.error)throw r.error;
 }catch(err){setError(({invalid_credentials:'E-mail ou senha incorretos.',email_not_confirmed:'Confirme seu e-mail antes de entrar.',over_email_send_rate_limit:'Aguarde alguns minutos para solicitar outro e-mail.',email_address_invalid:'Não foi possível enviar para esse endereço. Confira o e-mail.',unexpected_failure:'Não foi possível completar a solicitação. Tente novamente.'})[err.code]||err.message)}finally{setBusy(false)}};
 const recover=new URLSearchParams(location.search).has('recover');
 useEffect(()=>{const params=new URLSearchParams(location.search);const token_hash=params.get('token_hash');const type=params.get('type');if(!token_hash||!['invite','recovery','email'].includes(type))return;setBusy(true);supabase.auth.verifyOtp({token_hash,type}).then(({error})=>{if(error){setError('Link inválido ou expirado. Solicite um novo acesso.');setMode('login')}else{history.replaceState(null,'','/login?recover=1');setMode('recovery');setMessage('Conta validada. Defina sua senha.')}}).finally(()=>setBusy(false))},[]);
 useEffect(()=>{if(recover)setMode('recovery')},[recover]);
 return <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4"><div className="w-full max-w-md"><div className="flex justify-center mb-8"><a href="/"><Logo className="h-20"/></a></div><div className="rounded-2xl bg-white shadow-lg border p-8"><h1 className="text-2xl font-bold text-slate-800 mb-2">{mode==='register'?'Criar conta':mode==='reset'?'Recuperar senha':mode==='recovery'?'Definir nova senha':'Entrar na comunidade'}</h1><p className="text-sm text-slate-500 mb-6">Aliança Empreendedora</p><form onSubmit={submit} className="space-y-4">
 {mode==='register'&&<Input aria-label="Nome completo" placeholder="Nome completo" required value={name} onChange={e=>setName(e.target.value)}/>}
 {mode!=='recovery'&&<Input aria-label="E-mail" type="email" placeholder="E-mail" required value={email} onChange={e=>setEmail(e.target.value)}/>}
 {mode!=='reset'&&<Input aria-label="Senha" type="password" placeholder="Senha" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)}/>}
 {message&&<p className="text-sm text-green-700" role="status">{message}</p>}{error&&<p className="text-sm text-red-600" role="alert">{error}</p>}
 <Button disabled={busy} className="w-full bg-amber-500 hover:bg-amber-600" type="submit">{busy?'Processando…':mode==='register'?'Cadastrar':mode==='reset'?'Enviar link':mode==='recovery'?'Salvar senha':'Entrar'}</Button></form>
 {mode==='login'?<div className="flex flex-col gap-3 mt-5 text-sm"><button onClick={()=>setMode('reset')} className="text-amber-700">Esqueci minha senha</button><button onClick={()=>setMode('register')} className="text-amber-700">Criar conta / primeiro acesso</button></div>:<button className="mt-5 text-sm text-amber-700" onClick={()=>{setMode('login');setError('');setMessage('')}}>Voltar para o login</button>}
 </div></div></main>
}


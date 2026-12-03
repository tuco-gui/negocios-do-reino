import React,{createContext,useContext,useState,useEffect,useCallback} from 'react';
import {community,supabase} from '@/api/communityClient';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(null),[isLoadingAuth,setLoading]=useState(true);
 const checkAppState=useCallback(async()=>{try{const member=await community.auth.me();const {error}=await supabase.rpc("ensure_member_profile");if(error)throw error;setUser(member)}catch{setUser(null)}finally{setLoading(false)}},[]);
 useEffect(()=>{checkAppState();const {data:{subscription}}=supabase.auth.onAuthStateChange(()=>setTimeout(checkAppState,0));return()=>subscription.unsubscribe()},[checkAppState]);
 return <AuthContext.Provider value={{user,isAuthenticated:!!user,isLoadingAuth,isLoadingPublicSettings:false,authError:null,appPublicSettings:null,logout:community.auth.logout,navigateToLogin:community.auth.redirectToLogin,checkAppState}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>{const c=useContext(AuthContext);if(!c)throw Error('AuthProvider ausente');return c};


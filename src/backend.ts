import{createClient}from'@supabase/supabase-js';
const env=(import.meta as ImportMeta & {env:Record<string,string|undefined>}).env;
const url=env.VITE_SUPABASE_URL;
const key=env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const backend=url&&key&&key.startsWith('sb_publishable_')?createClient(url,key,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export async function googleLogin(){if(!backend)throw new Error('Konfigurasi Supabase belum tersedia');const {error}=await backend.auth.signInWithOAuth({provider:'google',options:{redirectTo:new URL(env.BASE_URL||'/',location.origin).href}});if(error)throw error}

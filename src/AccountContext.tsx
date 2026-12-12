import{createContext,useContext}from'react';
export const AccountContext=createContext<string|null>(null);
export const useAccount=()=>useContext(AccountContext);

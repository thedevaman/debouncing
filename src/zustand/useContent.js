import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useContent = create(persist(
    (set)=>({
       content:'',
       setContent:(string)=>set(()=>({
         content:string
       }))
    }),
    {name:"content"}
)
)
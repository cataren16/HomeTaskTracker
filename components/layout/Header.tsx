"use client"

import {  House, UserShield, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function Header(){

    const router = useRouter();
    const supabase = createClient();

    async function handleLogOut(){

        const {error} = await supabase.auth.signOut();
        if(error){
            return;
        }
        router.push("/login");
        return;
    }


    return(
        <header className="w-full flex justify-between items-center bg-[#EFE3E7] py-2 px-3 rounded-sm shadow-lg">
            <div className="flex items-center justify-center gap-2">
                <House size={35} className="text-[#A35C7A]"/>
                <div className="flex flex-col items-left justify-center">
                    <h1 className="font-extrabold text-md text-[#A35C7A]">Home Task Tracker</h1>
                    <p className="-mt-1 text-xs font-light text-[#7C7C7C]">Contabilitate în salahorie!</p>
                    
                </div>
                
            </div>
            <div className="flex items-center justify-center gap-5">
               <Link href="/admin">
                      <UserShield 
                        size={25} 
                        className="text-[#A35C7A]"/>
               </Link>
              
                <button 
                    type="button" 
                    className="cursor-pointer" 
                    onClick={handleLogOut}>
                    <LogOut size={25} className="text-[#A35C7A] "/>
                </button>
                
            </div>
        </header>

    );
}
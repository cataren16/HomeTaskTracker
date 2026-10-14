"use client"

import {  House, UserShield, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header(){

    const [isAdmin, setIsAdmin] = useState(false);

    const router = useRouter();
    const supabase = createClient();

    useEffect(()=>{
        handleAdminAcces()
    }, [])

    async function handleAdminAcces(){

        const {data, error} = await supabase.auth.getUser();

        if(!data.user || error){
            return;
        }

        const {data: userProfile, error: profileError} = await supabase
            .from("Utilizatori")
            .select("rol")
            .eq("id", data.user.id)
            .single();

        setIsAdmin(userProfile?.rol === "ADMIN");

    }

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
                <Link href="/">
                    <House size={35} className="text-[#A35C7A]"/>
                </Link>
                <div className="flex flex-col items-left justify-center">
                    <h1 className="font-extrabold text-md text-[#A35C7A]">Home Task Tracker</h1>
                    <p className="-mt-1 text-xs font-light text-[#7C7C7C]">Contabilitate în salahorie!</p>
                </div>
                
            </div>
            <div className="flex items-center justify-center gap-5">
              {isAdmin && (<Link href="/admin">
                      <UserShield 
                        size={25} 
                        className="text-[#A35C7A]"/>
               </Link>)}
              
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
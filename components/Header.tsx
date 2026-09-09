"use client"

import {  MopSparkles, UserShield, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabase";

export default function Header(){

    const router = useRouter();

    async function handleLogOut(){

        const {error} = await supabase.auth.signOut();
        if(error){
            return;
        }
        router.push("/login");
        return;
    }


    return(
        <header className="w-full flex justify-between items-center bg-[#A35C7A] py-2 px-3 rounded-sm shadow-lg">
            <div className="flex gap-1">
                <MopSparkles size={25} className="text-[#FBF5E5]"/>
                <h1 className="font-semibold text-xl text-[#FBF5E5]">Home Task Tracker</h1>
            </div>
            <div className="flex items-center justify-center gap-5">
                <UserShield size={25} className="text-[#FBF5E5]"/>
                <button type="button" className="cursor-pointer" onClick={handleLogOut}>
                    <LogOut size={25} className="text-[#FBF5E5]"/>
                </button>
                
            </div>
        </header>

    );
}
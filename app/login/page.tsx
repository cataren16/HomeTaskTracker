"use client";
import { useState } from "react";
import supabase from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {MopSparkles, MailQuestionMark, EyeClosed,HatGlasses} from 'lucide-react'


export default function LoginPage(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    
    const {data, error} = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if(error){
        console.log(error);
        return;
    }

    if(!data.user){
        return;
    }

    const {data: userProfile, error: profileError} = await supabase
        .from("Utilizatori")
        .select("*")
        .eq("id", data.user.id)
        .single();

    console.log(userProfile);
    console.log(profileError);

    if(profileError || !userProfile){
        return;
    }

    if(userProfile.status !== "ACTIV" ){
        return;
    }

    if(userProfile.trebuie_schimbata_parola){
        router.push("/change-password");
    } else
    {
        router.push("/");
    }
}
    return(
        <div className="flex min-h-screen items-center justify-center  bg-[#FFF5F5]">
            <div className="flex flex-col w-full max-w-md items-center justify-center  rounded-xl bg-[#C890A7] shadow-lg py-3 px-3 gap-2 ">
                <div className="flex justify-center items-center text-lg font-semibold text-[#FFF5F5] gap-1">
                        <MopSparkles size={24}/>
                        Home Task Tracker</div>
        
        <form onSubmit={handleSubmit} className=" flex flex-col w-full items-center justify-center bg-[#C890A7] gap-3">
        <div className="w-full relative ">
        <MailQuestionMark size={20} className="absolute top-1/2 -translate-y-1/2 left-3 text-[#4A4A4A]"/>
        <input 
            type="email" 
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-[#FFF5F5] rounded-lg px-3 py-2 text-[#FFF5F5] pl-10 "
        />
        </div>
        <div className="w-full relative ">
        <button
         type="button"
         onClick={()=>setShowPassword(!showPassword)}
         className="absolute top-1/2 -translate-y-1/2 left-3 bg-transparent border-0 p-0 cursor-pointer">
            {showPassword ? <HatGlasses size={20} className="text-[#4A4A4A]"/> : <EyeClosed size={20} className="text-[#4A4A4A]"/>}
        </button>
        <input 
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-[#FFF5F5] rounded-lg px-3 py-2 text-[#FFF5F5] pl-10"
        />
         </div>
        <button type="submit" className="w-full rounded-lg bg-[#FFF5F5] py-2 font-semibold text-[#4A4A4A] cursor-pointer hover:bg-[#F7D6DC] transition-colors duration-200">Spor la treabă!</button>
            </form>
        </div>
        </div>
    
    );
}
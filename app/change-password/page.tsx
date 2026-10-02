"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {MopSparkles, MailCheck, EyeClosed,Eye} from 'lucide-react'


export default function ChangePassword(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [confirmedPassword, setConfirmedPassword] = useState("");
    const [showConfirmedPassword, setShowConfirmedPassword] = useState(false);
    const [message, setMessage] = useState("");
    const router = useRouter();
    const supabase = createClient();

    // useEffect(()=>{

    //     async function checkAccess(){

    //         const {data} = await supabase.auth.getUser();

    //         if(!data.user){
    //             router.push("/login");
    //             return;
    //         }

    //         const {data : profileUser} = await supabase
    //             .from("Utilizatori")
    //             .select("*")
    //             .eq("id", data.user.id)
    //             .single()

    //         if(!profileUser){
    //             router.push("/login");
    //             return;
    //         }
    //         if(!profileUser.trebuie_schimbata_parola){
    //             router.push("/login");
    //             return;
    //         }

    //         if(profileUser.status === "INACTIV"){
    //             router.push("/login");
    //             return;
    //         }

    //     }

    //     checkAccess();

    // },[]);

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();

        setMessage("");

        if(password !== confirmedPassword){
            setMessage("Parolele nu coincid!");
            return;
        }

        if(password.length<6){
            setMessage("Parola trebuie sa aiba minim 6 caractere!");
            return;
        }

        const { error } = await supabase.auth.updateUser({
            password,
        });

    
        if (error) {
            setMessage("A apărut o eroare. Încearcă din nou!");
            return;
        }

        const {data: userData, error: profileError } = await supabase.auth.getUser();

        if(profileError || !userData.user){
            setMessage("Nu s-au putut încărca datele utilizatorului!");
            return;
        }

        const { error: updateProfileError} = await supabase
            .from("Utilizatori")
            .update({trebuie_schimbata_parola : false})
            .eq("id",userData.user.id);

        if(updateProfileError){
            setMessage("A apărut o eroare. Încearcă din nou!");
            return ;
        } else{
            router.push("/");
        }


        
    } 
    useEffect(() =>{

        async function loadUser(){
            const { data, error } = await supabase.auth.getUser();

             if(error || !data.user){
                router.push("/login");
                return;
            }

             setEmail(data.user.email ?? "");

            const {data : profileUser} = await supabase
                .from("Utilizatori")
                .select("*")
                .eq("id", data.user.id)
                .single()

            if(!profileUser){
                router.push("/login");
                return;
            }
            if(!profileUser.trebuie_schimbata_parola){
                router.push("/");
                return;
            }

            if(profileUser.status === "INACTIV"){
                await supabase.auth.signOut();
                router.push("/login");
                return;
            }
        }
        loadUser();
       
    },[]);
    return(
        <div className="flex min-h-screen items-center justify-center  bg-[#FFF5F5]">
        <div  className="flex flex-col w-full max-w-sm items-center justify-center  rounded-3xl bg-[#C890A7] shadow-lg py-7 px-6 gap-4 ">
         <div className="flex justify-center items-center text-lg font-semibold text-[#FFF5F5] gap-1">
                        <MopSparkles size={24}/>
                        Home Task Tracker</div>
        {message && (
            <p className="w-full text-md text-[#7A2E3A] -mt-3 text-center">{message}</p>
            )}
        <form onSubmit={handleSubmit} className=" flex flex-col w-full items-center justify-center bg-[#C890A7] gap-3">
            <div className="w-full relative">
            <MailCheck size={20}  className="absolute top-1/2 -translate-y-1/2 left-3 text-[#4A4A4A] opacity-70"/>
            <input 
                type="email" 
                placeholder="Email"
                value={email}
                readOnly
                className="w-full border border-[#FFF5F5] rounded-lg px-3 py-2 text-[#FFF5F5] pl-10 opacity-70"
            />
            </div>
            <div className="w-full relative ">
            <button type="button"
                className="absolute top-1/2 -translate-y-1/2 left-3 bg-transparent border-0 p-0 cursor-pointer "
                onClick={()=> setShowPassword(!showPassword)}
            > {showPassword ? <Eye size={20} className="text-[#4A4A4A]"/> : <EyeClosed size={20} className="text-[#4A4A4A]"/>} </button>
             <input 
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border border-[#FFF5F5] rounded-lg px-3 py-2 text-[#FFF5F5] pl-10 "
            />
            </div>
            <div className="w-full relative ">
                 <button type="button"
                className="absolute top-1/2 -translate-y-1/2 left-3 bg-transparent border-0 p-0 cursor-pointer "
                onClick={()=> setShowConfirmedPassword(!showConfirmedPassword)}
            > {showConfirmedPassword ? <Eye size={20} className="text-[#4A4A4A]"/> : <EyeClosed size={20} className="text-[#4A4A4A]"/>} </button>
             <input 
                type={showConfirmedPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmedPassword}
                onChange={e => setConfirmedPassword(e.target.value)}
                className="w-full border border-[#FFF5F5] rounded-lg px-3 py-2 text-[#FFF5F5] pl-10"
            />
            </div>
                
            <button type="submit" className="w-full rounded-lg bg-[#FFF5F5] py-2 font-semibold text-[#4A4A4A] cursor-pointer hover:bg-[#F7D6DC] transition-colors duration-200">
            Keep your home in sync!</button>
        </form>
        </div>
        </div>
    );
}
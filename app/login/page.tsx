    "use client";
    import { useState, useEffect } from "react";
    import { createClient } from "@/lib/supabase/client";
    import { useRouter } from "next/navigation";
    import {MopSparkles, MailQuestionMark, EyeClosed,HatGlasses} from 'lucide-react'


    export default function LoginPage(){

        const [email,setEmail] = useState("");
        const [password,setPassword] = useState("");
        const [showPassword, setShowPassword] = useState(false);
        const [message, setMessage] = useState("");
        const router = useRouter();
        const supabase = createClient();

        useEffect(() =>{

        async function checkAccess(){

            const {data} = await supabase.auth.getUser();

            if(data.user){

                const {data: userProfile} = await supabase
                    .from("Utilizatori")
                    .select("*")
                    .eq("id",data.user.id)
                    .single();

                if(!userProfile){
                        await supabase.auth.signOut();
                        setMessage("Nu s-au putut încărca datele utilizatorului.");
                        return;
                }

                if(userProfile.status === "INACTIV"){
                        await supabase.auth.signOut();
                        setMessage("Contul tau este inactiv!");
                        return;
                }

                if(userProfile.trebuie_schimbata_parola){
                    router.push("/change-password");
                    return;
                } else {
                    router.push("/");
                }
            }


        }

        checkAccess();

    },[]);

        async function handleSubmit(e: React.FormEvent){
        e.preventDefault();

        setMessage("");
        
        const {data, error} = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if(error){
            setMessage("Email sau parolă incorectă!")
            return;
        }

        if(!data.user){
            setMessage("A apărut o problemă la autentificare. Încearcă din nou.");
            return;
        }

        const {data: userProfile, error: profileError} = await supabase
            .from("Utilizatori")
            .select("*")
            .eq("id", data.user.id)
            .single();


        if(profileError || !userProfile){
            setMessage("Nu s-au putut încărca datele utilizatorului!");
            return;
        }

        if(userProfile.status !== "ACTIV" ){
            await supabase.auth.signOut();
            setMessage("Contul tău este inactiv!")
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
            <div className="flex min-h-screen items-center justify-center  bg-[#FFF5F5] px-4 ">
                <div className="flex flex-col w-full max-w-sm items-center justify-center  rounded-3xl bg-[#C890A7] shadow-lg py-7 px-6 gap-4 ">
                    <div className="flex justify-center items-center text-2xl font-semibold text-[#FFF5F5] gap-1">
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
            {message && (
                <p className="w-full text-sm text-[#7A2E3A] -mt-3">{message}</p>
            )}
            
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
            {message && (
                <p className="w-full text-sm text-[#7A2E3A] -mt-3">{message}</p>
            )}
            
            <button type="submit" className="w-full rounded-lg bg-[#FFF5F5] py-2 font-semibold text-[#4A4A4A] cursor-pointer hover:bg-[#F7D6DC] transition-colors duration-200">
                Keep your home in sync!</button>
                </form>
            </div>
            </div>
        
        );
    }
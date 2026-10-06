"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function useAccessGuard() {
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {

        async function checkAccess() {
            

            const {data, error} = await supabase.auth.getUser();

            if(!data.user || error){
                router.push("/login");
                return;
            }

            const {data: userProfile, error: profileError} = await supabase
                .from("Utilizatori")
                .select("*")
                .eq("id", data.user.id)
                .single();

            if(!userProfile || profileError){
                await supabase.auth.signOut();
                router.push("/login");
                return;
            }

            if(userProfile.status === "INACTIV"){
                await supabase.auth.signOut();
                router.push("/login");
                return;
            }

            if(userProfile.trebuie_schimbata_parola){
                router.push("/change-password");
                return;
            }

        }

        checkAccess();

    }, []);
}
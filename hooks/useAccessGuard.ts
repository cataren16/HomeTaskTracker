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
                router.replace("/login");
                return;
            }

            const {data: userProfile, error: profileError} = await supabase
                .from("Utilizatori")
                .select("status, trebuie_schimbata_parola")
                .eq("id", data.user.id)
                .single();

            if(!userProfile || profileError){
                await supabase.auth.signOut();
                router.replace("/login");
                return;
            }

            if(userProfile.status === "INACTIV"){
                await supabase.auth.signOut();
                router.replace("/login");
                return;
            }

            if(userProfile.trebuie_schimbata_parola){
                router.replace("/change-password");
                return;
            }

        }

        checkAccess();

    }, []);
}
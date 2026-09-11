"use client"

import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskCard from "@/components/TaskCard";
import supabase from "@/lib/supabase";
import Calendar from "@/components/Calendar";



export default function RegisterPage(){

const router = useRouter();
const [activities, setActivities] = useState<any[]>([]);

    useEffect(()=>{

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

        async function loadActivities(){

            const {data, error} = await supabase
                .from("Activitati")
                .select("*")
                .eq("status", "ACTIV")

                if(!data || error){
                    return;
                }

                setActivities(data);
                console.log(data);
        }

        checkAccess();
        loadActivities();

    },[]);


    return(
        <div className="flex flex-col w-full h-screen bg-[#FFF7F5] gap-5 w-full ">
            <Header/>
            <Calendar/>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mx-3 gap-5">
            {activities.map((activity)=>(
                <TaskCard
                    name={activity.nume}
                    description={activity.descriere}
                    daily_limit={activity.daily_limit}
                    icon_key={activity.icon_key}
                />
            ))
            }
           
        </div>
        </div>
    );
}
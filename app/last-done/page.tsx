'use client'

import Header from "@/components/layout/Header";
import LastDoneTaskCard from "@/components/last-done-tasks/LastDoneActivitiesCard";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import useAccessGuard from "@/hooks/useAccessGuard";

type LoadLastDoneActivites = {
    id: string,
    user_name: string | null,
    data_efectuarii: string | null,
    icon_key: string | null,
    activity_name: string | null
}



export default function lastDoneActivities(){

    const supabase = createClient();
    const [lastDoneActivities, setLastDoneActivities] = useState<LoadLastDoneActivites[]>([]);
    useAccessGuard();

    useEffect(()=>{

        async function LoadLastDoneActivites(){

            const {data, error } = await supabase.rpc("get_last_done_activities");

            if(error){
                console.error("Mesaj eroare:", error.message);
                return;
            }

           setLastDoneActivities(data ?? []);
        }

        LoadLastDoneActivites();

    },[])






    return(

        <div className=" flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5">
            <Header/>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 w-full gap-5 px-5 py-5">
           {lastDoneActivities.map((lastActivity)=>(
                <LastDoneTaskCard
                    key={lastActivity.id}
                    user_name={lastActivity.user_name}
                    data_efectuarii={lastActivity.data_efectuarii}
                    icon_key={lastActivity.icon_key}
                    activity_name={lastActivity.activity_name}
                    activity_done={lastActivity.data_efectuarii !== null}
                />
           ))} 
        </div>
        </div>
    )
}
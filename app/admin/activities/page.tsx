import Header from "@/components/layout/Header"
import { useState } from "react";


type AdminActivities = {
    p_id: string;
    p_name: string;
    p_status: string;
    p_description: string;
    p_limit: number;
};

const columns = [
    "Activitate",
    "Descriere",
    "Limită Zilnică",
    "Status",
    "Acțiuni"
];

export default function Activities(){

    const [activities, setActivities] = useState<AdminActivities[]>([]);

    async function loadActivities(){
        
    }

    return(
         <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5 ">
                    <Header/>


        </div>
    )
}
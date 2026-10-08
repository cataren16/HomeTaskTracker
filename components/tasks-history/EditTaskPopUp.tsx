'use client'

import Calendar from "../calendar/Calendar"
import { useState, useEffect } from "react"
import {Pencil,X,ChevronDown,ChevronUp,Check} from 'lucide-react'
import { createClient } from "@/lib/supabase/client";
import ErrorPopUp from "@/components/feedback/ErrorPopUp"

import {
    Trash2,
    Bath,
    Utensils,
    Circle,
    BedDouble,
    Sparkles,
    Wind
} from "lucide-react";

const HistoryActivityIcon = {
     trash: Trash2,
    bath: Bath,
    dishes: Utensils,
    vacuum: Wind,
    mop: Sparkles,
    bed: BedDouble,
};
type Activity = {
    id: string;
    nume: string;
    icon_key: string;
  
};

 

export default function EditTaskPopUp(
    {   markedDay,
        id_task,
        activity,
        onClosePopUp,
        onTaskUpdated}:{ markedDay : Date,
                        id_task : string,
                        activity : Activity,
                        onClosePopUp: () => void,
                        onTaskUpdated: () => Promise<void>}){

    const  [date, setDate] = useState<Date>(markedDay);
    const [showDropDown, setShowDropDown]=useState(false);
    const [activities, setActivities] = useState<any[]>([]);
    const [selectedActivity, setSelectedActivity]=useState<Activity>(activity);
    const [errorMessage, setErrorMessage]=useState<string | null>(null);
    const supabase = createClient();
   



    useEffect(()=>{

            if(errorMessage === null) return;

            const timer = setTimeout(()=>{
                setErrorMessage(null);
            },1000);

            return () => clearTimeout(timer);


        }, [errorMessage]);

async function updateTask(  p_id_task : string,
                            p_id_activitate: string,
                            p_date : Date){

    const formattedDate =
        `${p_date.getFullYear()}-${String(p_date.getMonth() + 1).padStart(2, "0")}-${String(p_date.getDate()).padStart(2, "0")}`;

    console.log({
    p_id_task,
    p_id_activitate,
    p_date: formattedDate
});

    const {error} = await supabase.rpc("update_task",{p_id_task,p_id_activitate,p_date: formattedDate});

    if(error){
        
        return error.message;
    }

    return null;



}

useEffect(()=>{
    async function loadActivities(){

            const {data, error} = await supabase
                .from("Activitati")
                .select("*")
                .eq("status", "ACTIV")

                if(!data || error){
                    return;
                }

                setActivities(data);
                
        }

       
        loadActivities();
    

    },[]);

    const Icon = HistoryActivityIcon[selectedActivity.icon_key as keyof typeof HistoryActivityIcon ] ?? Circle

    return(
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4 py-4">
            <div className="flex flex-col items-center justify-start bg-[#FEFCFC] w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl px-5 py-4 gap-3 shadow-[0_0_12px_rgba(187,105,68,0.50)]">
                <div className="flex justify-between items-center w-full ">
                    <div className="flex items-center justify-center gap-2">
                            <div className="flex items-center justify-center rounded-lg px-2 py-2 bg-[#A35C7A]/50">
                                <Pencil size={20} className="text-[#FFF5F5] "/>
                            </div>
                            <p className="font-semibold text-black text-xl">Editează Taskul</p>
                    </div>
                    <button type="button" className="cursor-pointer" onClick={onClosePopUp}>
                        <X size={35} className="text-black" />
                    </button>
                    
                </div>
                
                <div className="flex flex-col gap-2 justify-center items-start w-full">
                    <p className="text-gray-500 font-semibold ">Activitate</p>
                    <button type="button" 
                            onClick={()=>setShowDropDown(!showDropDown)}
                            className="flex justify-between items-center bg-[#A35C7A]/10 w-full rounded-lg px-2 py-2 gap-2">
                            <div className="flex gap-4 items-center">  
                                <div className="flex items-center justify-center rounded-lg px-2 py-2 bg-[#A35C7A]/50">
                                    <Icon size={20} className="text-[#FFF5F5] "/>
                                </div>
                                <span className=" text-black font-semibold text-medium">
                                    {selectedActivity?.nume}
                                </span>
                            </div>

                            {showDropDown ? <ChevronUp size={30} className="text-[#A35C7A]"/> : <ChevronDown size={30} className="text-[#A35C7A]"/>}
                    </button>
                    {showDropDown &&
                        <div className="flex flex-col w-full max-h-48 min-h-0 overflow-y-auto overscroll-contain rounded-lg bg-[#FEFCFC] px-2 py-2 gap-1 ">
                                {activities.map((activity)=>{
                                    
                                    const Icon = HistoryActivityIcon[activity.icon_key as keyof typeof HistoryActivityIcon ] ?? Circle
                                    return (
                                    
                                    <button type="button"
                                            key={activity.id}
                                            className="flex justify-between shrink-0 bg-[#A35C7A]/10 w-full py-3 px-3 rounded-md cursor-pointer text-black font-semibold text-md"
                                           onClick={() => {
                                                setSelectedActivity(activity);
                                                
                                            }}
                                    >
                                    <div className="flex gap-2 items-center justify-start">
                                        <div className="flex items-center justify-center rounded-lg px-2 py-2 bg-[#A35C7A]/50">
                                            <Icon size={15} className="text-[#FFF5F5] "/>
                                        </div>
                                        {activity.nume}
                                    </div>
                                        
                                       { selectedActivity?.nume === activity.nume ? <Check size={25} className="text-[#A35C7A]"/>: null}
                                    </button>
                                )})}
                        </div>    
                    
                    }
                </div>

                <div className="flex flex-col w-full items-start gap-2">
                    <p className="text-gray-500 font-semibold ">
                        Dată
                    </p>

                    <div className="w-full flex justify-center">
                        <Calendar
                            onDateSelect={setDate}
                            markedDay={date}
                        />
                    </div>
                </div>

                <button type="button" 
                        className="rounded-lg bg-[#A35C7A] w-full  h-10 shrink-0"
                        onClick={async ()=>{
                                                const succes = await  updateTask(id_task,
                                                                                selectedActivity.id,
                                                                                date);

                                                if(succes === null){
                                                    await onTaskUpdated();
                                                    onClosePopUp();
                                                    return;
                                                }
                                                setErrorMessage(succes);
                                                
                                           }}>
                    Salvează
                </button>
            </div>

        {errorMessage ? <ErrorPopUp errorMessage={errorMessage}/> : null}
     </div>
    )
}
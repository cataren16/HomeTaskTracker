
'use client'
import {CalendarCheck2, User,Clock,Pencil,Trash} from 'lucide-react'
import { useState, useEffect } from 'react';
import EditTaskPopUp from './EditTaskPopUp';
import WarningPopUp from "@/components/feedback/WarningPopUp"
import ErrorPopUp from "@/components/feedback/ErrorPopUp"
import { createClient } from "@/lib/supabase/client";

type loadTask={
    id_activitate : string,
    current_user : string | null,
    current_user_role : string | null,
    user_name : string,
    created_at : string,
    activity_name : string,
    icon_key : string,
    data_efectuarii : string,
    id_posesor_task : string,
    id_task : string,
    onTaskUpdated: () => Promise<void>
}

import {
    Trash2,
    Bath,
    Utensils,
    Circle,
    BedDouble,
    Sparkles,
    Wind
} from "lucide-react";



const lastDoneActivityIcon = {
     trash: Trash2,
    bath: Bath,
    dishes: Utensils,
    vacuum: Wind,
    mop: Sparkles,
    bed: BedDouble,
};

export default function TaskHistoryCard({
    id_activitate,
    current_user,
    current_user_role,
    user_name,
    created_at,
    activity_name,
    icon_key,
    data_efectuarii,
    id_posesor_task,
    id_task,
    onTaskUpdated
}:loadTask){

     const Icon = lastDoneActivityIcon[icon_key as keyof typeof lastDoneActivityIcon ] ?? Circle
     const[showEditPopUp, setShowEditPopUp]=useState(false);
     const [showWarningPopUp, setShowWarningPopUp]=useState(false);
     const [showErrorMessage, setShowErrorMessage]=useState<string | null>(null);
    const supabase = createClient();


    async function deteleTask(p_id_task : string){

        const {error} = await supabase.rpc("delete_task", {
                                        p_id_task: p_id_task
                                    })

        if(error){
            setShowErrorMessage(error.message);
            setShowWarningPopUp(false);
            return false;
        }

        onTaskUpdated();
        return true;
    }



    useEffect(()=>{

            if(showErrorMessage === null) return;

            const timer = setTimeout(()=>{
                setShowErrorMessage(null);
            },2000);



            return () => clearTimeout(timer);


        }, [showErrorMessage]);
    



    return(
    <div className=" flex flex-col md:flex-row justify-start items-center bg-[#FEFCFC] shadow-[0_0_12px_rgba(163,92,122,0.30)] rounded-xl px-2 py-2 gap-3">
        <div className='flex w-full min-w-0 gap-3'>
            <div className=' flex justify-center items-center bg-[#A35C7A]/50 py-2 px-3 rounded-lg '>
                <Icon size={30} className='text-[#FFF5F5]'/>
            </div>
        <div className='flex flex-col justify-center gap-2'>
                <p className='text-black font-semibold text-lg'>{activity_name}</p>
            <div className="flex items-center gap-1 min-w-0">
                <User size={18} className="shrink-0 text-[#A35C7A]" />

                <p className="text-sm text-[#979797] min-w-0">
                    Înregistrat de:{" "}
                    <span className="font-semibold text-[#2b2a2a]">
                        {user_name}
                    </span>
                </p>
            </div>
            <div className="flex items-center gap-1 min-w-0">
                <Clock size={18} className="shrink-0 text-[#A35C7A]" />

                <p className="min-w-0 text-sm text-[#979797]">
                    Înregistrat la:{" "}
                    <span className="font-semibold text-[#A35C7A]">
                        {new Date(created_at).toLocaleTimeString("ro-RO", {
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "Europe/Bucharest"
                        })}
                    </span>
                </p>
            </div>
        </div>
        </div>
        {(current_user_role === 'ADMIN' || current_user === id_posesor_task) && (
        
                <>
                <div className='flex w-full min-w-0 gap-3 md:w-24 md:shrink-0 md:flex-col'>
                <button type='button'
                        className='flex justify-center items-center gap-1 px-2 py-2 bg-[#A35C7A]/80 w-full rounded-lg cursor-pointer hover:bg-[#A35C7A]/50'
                        onClick={()=>setShowEditPopUp(true)}>

                    <Pencil size={15}/>
                    Edit
                </button>

                <button type='button' 
                        className='flex justify-center items-center gap-1 px-2 py-2 bg-[#A35C7A]/80 w-full rounded-lg cursor-pointer  hover:bg-[#A35C7A]/50'
                        onClick={()=>setShowWarningPopUp(true)}
                        >
                    <Trash  size={15}/>
                    Delete
                </button>
            </div>

            {showEditPopUp && (<EditTaskPopUp markedDay={new Date(data_efectuarii + "T12:00:00")}  id_task={id_task} activity={{
                                                                                                                id: id_activitate,
                                                                                                                nume: activity_name,
                                                                                                                icon_key: icon_key
                                                                                                                                    }} onClosePopUp={() => setShowEditPopUp(false)} onTaskUpdated={onTaskUpdated}/>
                                                                                                                                    
            )}

            </>
           )}
               
           {showWarningPopUp && (
                    <WarningPopUp 
                                warningMessage="Vrei sigur sa stergi acest task?"
                                onClose={()=>setShowWarningPopUp(false)}
                                onConfirm={()=>deteleTask(id_task)} />
                )}

            {showErrorMessage && (
                <ErrorPopUp errorMessage={showErrorMessage}/>
            )}
                
            </div>
            

     
    )
   
}
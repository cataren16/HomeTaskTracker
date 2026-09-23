'use client'

import Header from "@/components/Header"
import TasksHistoryCard from "@/components/TasksHistoryCard"
import supabase from "@/lib/supabase"
import { useState, useEffect } from "react"
import {TaskHistoryItem} from "@/types/taskHistory"




export default function TasksHistory(){

    const [allTasks, setAllTasks]= useState<TaskHistoryItem[]>([]);
    const [currentUser, setCurrentUser]=useState<string | null>(null);
     const [currentUserRole, setCurrentUserRole]=useState<string | null>(null);


    async function loadAllTasks(){
        const {data, error}= await supabase.rpc("get_all_tasks");

        if(error){
            console.error("Mesaj eroare:", error.message);
            return;
            }
            setAllTasks(data ??[]);
        }
    useEffect(()=>{

        async function getCurrentUser(){

            const {data, error} = await supabase.auth.getUser();

            if(error){
                console.error("Mesaj eroare:", error.message);
                return;
            }
            if(!data.user.id){
                return;
            }

            const {data : dataProfile, error: errorProfile} = await supabase
                    .from("Utilizatori")
                    .select("rol")
                    .eq("id",data.user.id)
                    .single();

            if(errorProfile){
                console.error("Mesaj eroare:", errorProfile.message);
                return;

            }

            if(!dataProfile.rol){
                return;
            }

            setCurrentUserRole(dataProfile.rol);
            setCurrentUser(data.user.id)
        }
        getCurrentUser();
        loadAllTasks();
    },[]);

    const groupedTasks = allTasks.reduce<Record<string, TaskHistoryItem[]>>(
    (acc, task) => {

        const date = task.data_efectuarii;

        if (!acc[date]) {
            acc[date] = [];
        }

        acc[date].push(task);

        return acc;

    },
    {}
    );
    return(

        <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5">
            <Header />
             <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-9 py-4">
            {Object.entries(groupedTasks).map(([date, tasks]) => (
                    <TasksHistoryCard
                    key={date}
                    current_user={currentUser}
                    current_user_role={currentUserRole}
                    data_efectuarii={date}
                    taskuri_grupate={tasks}
                    onTaskUpdated={loadAllTasks}
                />
            ))}
           
        </div>
        </div>
    )
}
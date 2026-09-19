'use client'

import Header from "@/components/Header"
import TasksHistoryCard from "@/components/TasksHistoryCard"
import supabase from "@/lib/supabase"
import { useState, useEffect } from "react"


type loadAllTasks={
  id_task : string,
  user_name : string,
  data_efectuarii : string,
  created_at : string,
  activity_name : string,
  icon_key : string
}

export default function TasksHistory(){

    const [allTasks, setAllTasks]= useState<loadAllTasks[]>([]);

    useEffect(()=>{

        async function loadAllTasks(){
            const {data, error}= await supabase.rpc("get_all_tasks");

            if(error){
                console.error("Mesaj eroare:", error.message);
                return;
            }

            setAllTasks(data ??[]);
        }

        loadAllTasks();
    },[]);

    const groupedTasks = allTasks.reduce<Record<string, loadAllTasks[]>>(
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
                    data_efectuarii={date}
                    taskuri_grupate={tasks}
                />
            ))}
           
        </div>
        </div>
    )
}
'use client'

import {CalendarCheck2,ChevronDown,ChevronUp } from 'lucide-react'
import { useState } from 'react'
import TaskHistoryCard from './TaskHistoryCard'
import type { TaskHistoryItem } from "@/types/taskHistory";

type historyTasksCard ={
    current_user : string | null;
    current_user_role : string | null;
    data_efectuarii : string,
    taskuri_grupate : TaskHistoryItem[],
    onTaskUpdated: () => Promise<void>
}

export default function TasksHistoryCard({
    current_user,
    current_user_role,
    data_efectuarii,
    taskuri_grupate,
    onTaskUpdated

  }: historyTasksCard){

    const [showHistoryCards, setShowHistoryCards] = useState(true)

    return(

        <div className="flex flex-col items-center w-full bg-[#FFF7F5] gap-3 px-2 ">
              
                <button type="button" 
                        className="flex justify-between items-center bg-[#A35C7A]/30 w-full rounded-lg px-2 py-4 shadow-[0_0_12px_rgba(163,92,122,0.30)]"
                        onClick={() => setShowHistoryCards(!showHistoryCards)}>
                    <div  className='flex justify-start items-center gap-2'>
                        <CalendarCheck2 size={20} className='text-[#A35C7A]'/>
                        <p className='text-[#A35C7A] font-semibold text-md'>{new Date(data_efectuarii + "T12:00:00").toLocaleDateString("ro-RO", {
                                                                            day: "numeric",
                                                                            month: "long",
                                                                            year: "numeric"
                                                                        })}</p>
                    </div>
                    {showHistoryCards ? <ChevronDown size={25} className='text-[#A35C7A]'/> : <ChevronUp size={25} className='text-[#A35C7A]'/>}
                       
                </button>
                
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-5 px-2 ${showHistoryCards ? `visibile` : `hidden`}`}>

                    {
                        taskuri_grupate.map((task)=>(
                                <TaskHistoryCard
                                            key={task.id_task}
                                            id_activitate={task.id_activitate}
                                            current_user={current_user}
                                            current_user_role={current_user_role}
                                            user_name={task.user_name}
                                            created_at={task.created_at}
                                            activity_name={task.activity_name}
                                            icon_key={task.icon_key}
                                            data_efectuarii={data_efectuarii}
                                            id_posesor_task={task.id_posesor_task}
                                            id_task={task.id_task}
                                            onTaskUpdated={onTaskUpdated}
                                />
                        ))

                    }
                        
                </div>
               
        </div>
    )
}
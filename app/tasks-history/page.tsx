'use client'

import Header from "@/components/layout/Header"
import TasksHistoryCard from "@/components/tasks-history/TasksHistoryCard"
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect, use } from "react"
import {TaskHistoryItem} from "@/types/taskHistory"
import FilterDropdown from "@/components/form/FilterDropdown"
import {UserRound, Menu} from 'lucide-react'
import FiltruCalendar from "@/components/calendar/FiltruCalendar"
import useAccessGuard from "@/hooks/useAccessGuard";


type HistoryFilterUser = {
    p_id: string;
    p_name: string;
};

type HistoryFilterActivity = {
    id: string;
    nume: string;
};

export default function TasksHistory(){

    const [allTasks, setAllTasks]= useState<TaskHistoryItem[]>([]);
    const [currentUser, setCurrentUser]=useState<string | null>(null);
    const [currentUserRole, setCurrentUserRole]=useState<string | null>(null);
    const [users, setUsers] = useState<{ id: string; label: string }[]>([]);
    const [selectedUser, setSelectedUser]=useState<string | null>(null);
    const [activities, setActivities] = useState<{ id: string; label: string }[]>([]);
    const [selectedActivity, setSelectedActivity]=useState<string | null>(null);
    const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
    const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
    const supabase = createClient();
    useAccessGuard();


    async function loadAllTasks(){
        const {data, error}= await supabase.rpc("get_all_tasks");

        if(error){
            console.error("Mesaj eroare:", error.message);
            return;
            }
            setAllTasks(data ??[]);
        }

    async function getAllUsers(){

        const {data, error} = await supabase.rpc("get_users_for_history_filter")
          

        if(error){
            console.error("Mesaj eroare:", error.message);
                return;
        }

        if(!data){
            return;
        }

        setUsers(data.map((user : HistoryFilterUser)=>({
            id: user.p_id,
            label: user.p_name
        })))

        console.log("Users din Supabase:", data);
    }

    async function getAllActivities(){

        const {data,error}= await supabase
            .from("Activitati")
            .select("id, nume")
            .eq("status", "ACTIV")

        if(error){
            console.error("Mesaj eroare:", error.message);
                return;
        }


        if(!data){
            return;
        }

        setActivities(
            data.map((activity: HistoryFilterActivity) => ({
                id: activity.id,
                label: activity.nume
            }))
);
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
        getAllUsers();
        getAllActivities();
        
    },[]);

const filteredTasks = allTasks.filter(task => {
    const matchesUser =
        !selectedUser || task.id_posesor_task === selectedUser;

    const matchesActivity =
        !selectedActivity || task.id_activitate === selectedActivity;

    let matchesDate = true;

    if (selectedStartDate && selectedEndDate) {
        const startDate = formatDateForFilter(selectedStartDate);
        const endDate = formatDateForFilter(selectedEndDate);

        matchesDate =
            task.data_efectuarii >= startDate &&
            task.data_efectuarii <= endDate;
    }
    else if (selectedStartDate) {
        const startDate = formatDateForFilter(selectedStartDate);

        matchesDate = task.data_efectuarii === startDate;
    }

    return matchesUser && matchesActivity && matchesDate;
});

    const groupedTasks = filteredTasks.reduce<Record<string, TaskHistoryItem[]>>(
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

    function formatDateForFilter(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
    return(

        <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5">
            <Header />
            <div className="flex flex-col md:flex-row justify-center items-center w-full gap-5 px-3">
                <FilterDropdown 
                    options={users} 
                    onSelectOption={setSelectedUser} 
                    selectedOptionId={selectedUser} 
                    allOptionsMessage={"Toți utilizatorii"}
                    Icon={UserRound}/>

                 <FilterDropdown 
                    options={activities} 
                    onSelectOption={setSelectedActivity} 
                    selectedOptionId={selectedActivity} 
                    allOptionsMessage={"Toate activitatile"}
                    Icon={Menu}/>

                <FiltruCalendar
                    selectedEndDay={selectedEndDate}
                    selectedStartDay={selectedStartDate}
                    onRangeChange={(startDate, endDate)=>{
                        setSelectedStartDate(startDate);
                        setSelectedEndDate(endDate);
                    }}/>
            </div>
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
"use client"

import Header from "@/components/Header";
import {CalendarCog, ChevronDown,ChevronUp, SquareCheckBig,Check } from 'lucide-react'
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskCard from "@/components/TaskCard";
import { createClient } from "@/lib/supabase/client";
import Calendar from "@/components/Calendar";
import SuccesPopUp from "@/components/SuccesPopUp";
import ErrorPopUp from "@/components/ErrorPopUp";



export default function RegisterPage(){

const router = useRouter();
const [activities, setActivities] = useState<any[]>([]);
const  [date, setDate] = useState(new Date());
const [showCalendar, setShowCalendar] = useState(false);
const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);
const [showSucces, setShowSucces] = useState<boolean>(false);
const [showError, setShowError] = useState<boolean>(false);
const [errorMessage, setErrorMessage]=useState<string>("");
const [userId, setuserId] = useState<string>();
const [activityCounts , setActivityCounts] = useState<Record<string,number>>({});
const [countsRefresh, setCountsRefresh] = useState(0);
const supabase = createClient();

function handleSelectedTask(id: string){
    setSelectedTaskIds(previous =>{
        if(previous.includes(id)){
            return previous.filter(taskId => taskId!=id);
        }

        return [...previous, id ];
    } )
}

        useEffect(()=>{

            async function loadActivityCounts(date : Date){

            const selectedDate = [
                    date.getFullYear(),
                    String(date.getMonth() + 1).padStart(2, "0"),
                    String(date.getDate()).padStart(2, "0")
                    ].join("-");

            const {data, error} = await supabase.rpc("get_activity_counts",{
                p_date: selectedDate
            });

            if (error) {
            console.error("Eroare la încărcarea numărătorilor:", error.message);
            return;
            }

            const rows = (data ?? []) as {
                id_activity: string;
                completed_count: number;
            }[];

           const counts = rows.reduce(
                (acc, activity) => {
                 acc[activity.id_activity] = activity.completed_count;
                return acc;
            },
            {} as Record<string, number>
            );

                setActivityCounts(counts);
            }

            loadActivityCounts(date);

        },[date, countsRefresh]);

        useEffect(()=>{

            if(!showSucces) return;

            const timer = setTimeout(()=>{
                setShowSucces(false);
            },1000);

            return () => clearTimeout(timer);


        }, [showSucces]);

         useEffect(()=>{

            if(!showError) return;

            const timer = setTimeout(()=>{
                setShowError(false);
            },2000);

            return () => clearTimeout(timer);


        }, [showError]);


    useEffect(()=>{

        async function checkAccess() {
            

            const {data, error} = await supabase.auth.getUser();

            if(!data.user || error){
                router.push("/login");
                return;
            }

            setuserId(data.user.id);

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
        setCountsRefresh(1);

    },[]);

    async function handleRegisterTask(selectedTasks : string[], date : Date){

        const selectedDate = [
                    date.getFullYear(),
                    String(date.getMonth() + 1).padStart(2, "0"),
                    String(date.getDate()).padStart(2, "0")
                    ].join("-");

        const {error} = await supabase.rpc("register_tasks", {
        p_activities_id: selectedTasks,
        p_date: selectedDate
    });

    if(error){
        setErrorMessage(error.message);
        setShowError(true);
        setCountsRefresh(previous => previous + 1);
        return;
    }

      setSelectedTaskIds([]);
      setShowSucces(true);
      setCountsRefresh(previous => previous + 1);

    }

    return(
        <div className="relative flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5 ">
            <Header/>
            <div className="flex flex-col items-center w-full gap-5 px-5 py-5">
            <div className="flex justify-center items-center bg-[#A35C7A]/10 w-full max-w-sm rounded-lg py-2 px-2  gap-2 shadow-[0_0_8px_rgba(163,92,122,0.40)]">
                <div className=" flex justify-center items-center bg-[#A35C7A]  px-1 py-1 rounded-lg">
                    <CalendarCog size={25} className="text-[#FFF5F5]"/> 
                </div>
                <div className="flex flex-1 capitalize whitespace-nowrap text-[#A35C7A] font-semibold items-center justify-center text-lg">
                    {
                        date.toLocaleDateString("ro-Ro",{
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })
                    }
                </div>
                <button  type="button" onClick={()=>setShowCalendar(!showCalendar)}>
                    {showCalendar ?   <ChevronUp size={25} className="text-[#A35C7A]"/>:<ChevronDown size={25} className="text-[#A35C7A]"/>}
                </button>
                
            </div>
            {showCalendar && <Calendar onDateSelect={setDate} markedDay={new Date()}/>}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 w-full gap-5">
            {activities.map((activity)=>(
                <TaskCard
                    key={activity.id}
                    id={activity.id}
                    name={activity.nume}
                    description={activity.descriere}
                    daily_limit={activity.daily_limit}
                    icon_key={activity.icon_key}
                    onSelectedTask={handleSelectedTask}
                    selected={selectedTaskIds.includes(activity.id)}
                    count={activityCounts[activity.id] ?? 0}
                />
            ))
            }
           
        </div>
        <div className="flex gap-3 items-stretch justify-center bg-[#FEFCFC] w-full max-w-[600px] rounded-lg shadow-sm px-2 py-2 ">
            < SquareCheckBig size={25} className="text-[#A35C7A] self-center"/>
            <div className="flex flex-col">
                <p className="text-black text-md  font-semibold hidden md:block">{selectedTaskIds.length} taskuri selectate</p>
                <p className="text-black text-md  font-semibold md:hidden">{selectedTaskIds.length} selectate</p>

                <p className="text-[#7C7C7C] text-sm hidden md:block">Vei înregistra aceste taskuri pentru {
                        date.toLocaleDateString("ro-Ro",{
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })
                    }</p>

                    <p className="text-[#7C7C7C] text-sm md:hidden">{
                        date.toLocaleDateString("ro-Ro",{
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })
                    }</p>
            </div>
                    
            <button type="button"
                    className="flex flex-1  items-center justify-center gap-3 rounded-lg bg-[#A35C7A] font-semibold text-[#FEFCFC] cursor-pointer hover:opacity-70 "
                    onClick={()=>handleRegisterTask(selectedTaskIds,date)}>
                 <Check size={25}/>
                <p className="text-white text-sm text-lg font-semibold hidden md:block">Confirmă</p>
            </button>
          
        </div>
        </div>
        {showSucces && <SuccesPopUp/>}
        {showError && <ErrorPopUp errorMessage={errorMessage}/>}
        </div>
    );
}
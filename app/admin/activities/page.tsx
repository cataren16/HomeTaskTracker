
'use client'
import Header from "@/components/layout/Header"
import ErrorPopUp from "@/components/feedback/ErrorPopUp";
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect, act } from "react";
import ActivityTableCell from "@/components/activities/ActivityTabelCell";
import ActivityTableDesciption from "@/components/activities/ActivityTableDescription";
import CustomTable from "@/components/table/CustomTable";
import {Plus, Table} from 'lucide-react'
import StatusTableCell from "@/components/table/StatusTableCell";
import ActivityTableDailyLimit from "@/components/activities/ActivityTableDailyLimit";
import CreateActivityModal from "@/components/activities/CreateActivityModal";
import TableActions from "@/components/table/TableActions";
import EditActivityModal from "@/components/activities/EditActivityModal";

type AdminActivities = {
    id: string;
    nume: string;
    status: string;
    descriere: string;
    daily_limit: number;
    icon_key: string;
};

const columns = [
    "Activitate",
    "Descriere",
    "Limită Zilnică",
    "Status",
    "Acțiuni"
];

type selectedActivity = {
    id : string,
    name : string, 
    description : string,
    status : string,
    daily_limit: string,
    icon_key : string
}



export default function Activities(){

    const [activities, setActivities] = useState<AdminActivities[]>([]);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [showCreateActivityModal, setShowCreateActivityModal] = useState(false);
    const [showEditActivityModal, setShowEditActivityModal] = useState(false);
    const [showWarningModal, setShowWarningModal] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState<selectedActivity | null>(null);
    const supabase= createClient();

    useEffect(()=>{

        loadActivities();
    },[]);

    async function loadActivities(){

        const {data , error}= await supabase
            .from("Activitati")
            .select("*");

        if(error){
            setErrorMessage("Eroare load activitati");
            setShowErrorModal(true);
            return;
        }

        setActivities(data ?? []);
      

        
    }

    async function handleDeactivateActivity(id : string){

        //send the request for changing the status's user 

        const response = await fetch(`/api/admin/activities/${id}/deactivate`,{
            method: "PATCH"
        })

        const data = await response.json();

        if (!response.ok) {
            setErrorMessage(data.console);
            setShowErrorModal(true);
            return false;
        }

        loadActivities();

        return true;

    }

    useEffect(()=>{
    
        if(errorMessage === null) return;
    
        const timer = setTimeout(()=>{
            setShowErrorModal(false);
            setErrorMessage("");
        },1000);
    
        return () => clearTimeout(timer);
    
    
    }, [errorMessage]);


    const rows = activities.map((activity)=>({
            id: activity.id,
            cells: [
                <ActivityTableCell name={activity.nume} icon_key={activity.icon_key}/>,
                <ActivityTableDesciption text={activity.descriere}/>,
                <ActivityTableDailyLimit number={activity.daily_limit}/>,
                <StatusTableCell status={activity.status}/>,
                <TableActions onEditOption={()=>{
                    
                                setSelectedActivity({
                                    id : activity.id,
                                    name : activity.nume, 
                                    description : activity.descriere,
                                    status : activity.status,
                                    daily_limit: String(activity.daily_limit),
                                    icon_key : activity.icon_key
                                })
                    
                                setShowEditActivityModal(true)}} onConfirmDelete={()=>handleDeactivateActivity(activity.id)} message="Ești sigur că vrei să dezactivezi activitatea?"/>
                    ]
                }));


    return(
        <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5 ">
            <Header/>
            <div className="flex flex-col justify-center items-end px-5 py-5 w-full gap-5">
                <button 
                    className=" flex items-center justify-center gap-2 bg-[#A35C7A] px-5 py-2 rounded-lg hover:bg-[#A35C7A]/50 hover:text-[#A35C7A] text-[#FFF7F5] cursor-pointer"
                    onClick={()=>setShowCreateActivityModal(true)}>
                    <Plus size={20} strokeWidth={2.5} />
                    <p className="text-sm font-semibold ">Activitate Nouă</p>
                </button>
            <div className="w-full overflow-x-auto  rounded-2xl shadow-[0_0_12px_rgba(163,92,122,0.30)]">
            <div className="min-w-[750px] px-2 py-2">
            <CustomTable
                columns={columns}
                rows={rows}/>
            </div>
            </div>
            </div>
            {showErrorModal && (<ErrorPopUp errorMessage={errorMessage}/>)}
            {showCreateActivityModal && (<CreateActivityModal 
                                                onCloseModal={()=>setShowCreateActivityModal(false)} 
                                                onActivityCreated={loadActivities}/>)}
            {showEditActivityModal && selectedActivity ? (<EditActivityModal 
                                                onCloseModal={()=>setShowEditActivityModal(false)}
                                                onActivityEdited={loadActivities}
                                                selectedActivity={selectedActivity}/>) : null}
        </div>
        
        
    )
}
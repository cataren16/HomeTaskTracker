import { HousePlus } from 'lucide-react';
import { useState, useEffect } from 'react';
import FormInput from '../form/FormInput';
import { activityIcons } from '@/config/activityIcons';
import CustomDropDown from '../form/CustomDropDown';
import ErrorPopUp from '../feedback/ErrorPopUp';


type CreateActivityModalProps = {
    onCloseModal : () =>void;
    onActivityCreated : () =>void;
}

export default function CreateActivityModal({onCloseModal,onActivityCreated}:CreateActivityModalProps){

    const iconOptions = Object.entries(activityIcons).map(
        ([key, value]) => ({
            id: key,
            label: value.label
        })
    );

    const statusOptions = [
        {id: "ACTIV", label:"Activ"},
        {id: "INACTIV", label:"Inactiv"}
    ]

    const DailyLimitOptions = [
        {id: "NELIMITAT", label:"Ꝏ"},
        {id: "1", label:"1"},
        {id: "2", label:"2"},
        {id: "3", label:"3"},
        {id: "4", label:"4"},
    ]

    const [activityTitle, setActivityTitle]=useState("");
    const [activityDescription, setActivityDescription] = useState("");
    const [selectedIcon, setSelectedIcon] = useState(iconOptions[0].id);
    const [activityStatus, setActivityStatus] = useState(statusOptions[0].id);
    const [activityDailyLimit, setActivityDailyLimit] = useState(DailyLimitOptions[0].id);
     const [showErrorPopUp, setShowErrorPopUp] = useState(false);
    const [errorMessage, setErrorMessage]= useState("");

    async function handleCreateActivity(){

        const response = await fetch("/api/admin/activities",{

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nume:activityTitle,
                descriere:activityDescription,
                daily_limit:activityDailyLimit,
                status: activityStatus,
                icon_key : selectedIcon
            })
        })

        const data = await response.json();

        console.log("STATUS:", response.status);
        console.log("SERVER RESPONSE:", data);

        //if saving faild then show pop up error for some seconds
        if(!response.ok){
            setShowErrorPopUp(true);
            setErrorMessage("Eroare la crearea activității!");
        return;
        }

        onActivityCreated();
        onCloseModal();
        

        
    }

    useEffect(()=>{
    
        if(!showErrorPopUp) return;
    
        const timer = setTimeout(()=>{
                setShowErrorPopUp(false);
        },2000);
    
        return () => clearTimeout(timer);
    
    
    }, [showErrorPopUp]);


    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#faf2f2] w-full max-w-md rounded-2xl py-2 gap-5 shadow-[0_0_8px_rgba(255,0,0,0.50)]">
                <div className="flex justify-start items-center gap-2 w-full px-3">
                    <div className="flex items-center justify-center rounded-full py-3 px-3 bg-[#A35C7A]/10">
                        <HousePlus size={25} className="text-[#A35C7A]"/>
                    </div>
                        <div className="flex flex-col justify-center items-start">
                            <p className="text-[#601D49] font-semibold text-lg">Adaugă Activitate</p>
                            <p className="text-[#601D49] font-light text-xs">Completează datele pentru a creea o nouă activitate.</p>
                        </div>
                </div>
                <div className="flex flex-col gap-3 jutify-center items-start w-full px-4">

                    <div className='flex items-center justfy-start w-full gap-3'>

                        <div className='flex-[2]'>
                        <FormInput
                            label="Nume Activitate"
                            placeholder="Numele activității"
                            value={activityTitle}
                            onValueChanged={setActivityTitle}
                
                            />
                        </div>

                        <div className=" flex-[1] flex flex-col items-start justofy-center gap-1 w-full">
                                    <p  className="text-[#601D49] text-sm font-semibold">Limita Zilnică</p>
                                    <CustomDropDown options={DailyLimitOptions} selectedOption={activityDailyLimit} onSelectedOption={setActivityDailyLimit}/>
                        </div>

                    </div>       
                    <FormInput
                        label="Descriere"
                        placeholder="Introduceți descrierea activității"
                        value={activityDescription}
                        onValueChanged={setActivityDescription}
                    />

                    <div className="flex gap-3 w-full justify-center items-center">
                        <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Icon</p>
                                <CustomDropDown options={iconOptions} selectedOption={selectedIcon} onSelectedOption={setSelectedIcon}/>
                        </div>
                        <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Status</p>
                                <CustomDropDown options={statusOptions} selectedOption={activityStatus} onSelectedOption={setActivityStatus}/>
                        </div>
                    </div>

                    <div className="flex gap-5 justify-between items-center w-full">
                            <button 
                                type="button"
                                className="flex-1  bg-[#ecd8e5] rounded-lg text-[#601D49] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md"
                                onClick={onCloseModal}>Anulează</button>
                            <button 
                                type="button"
                                className="flex-1  bg-[#601D49]/50 rounded-lg text-[#FEFCFC] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md"
                                onClick={handleCreateActivity}>Creează Activitate</button>
                          </div>
                        
                </div>
            </div>

            {showErrorPopUp && (<ErrorPopUp errorMessage={errorMessage}/>)}
        </div>
    )
}

"use client";

import {UserRoundPlus} from "lucide-react"
import FormInput from "@/components/form/FormInput"
import CustomDropDown from "../form/CustomDropDown"
import { useEffect, useState } from "react"
import ErrorPopUp from "../feedback/ErrorPopUp";

type CreateUserModalProps ={
    onCloseModal : ()=>void;
    onUserCreated : () => void;
    showTemporaryPassword : () => void;
    setTemporaryPassword : (temporaryPassword : string) => void;
}


export default function CreateUserModal({onCloseModal, onUserCreated, showTemporaryPassword, setTemporaryPassword}: CreateUserModalProps){

    const roleOptions = [
         {id: "MEMBRU", label:"Membru"},
         {id: "ADMIN", label:"Admin"}
    ]

    const statusOptions = [
        {id: "ACTIV", label:"Activ"},
        {id: "INACTIV", label:"Inactiv"}
    ]

    const [userRole, setUserRole] = useState(roleOptions[0].id)
    const [userStatus, setUserStatus] = useState(statusOptions[0].id)
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [showErrorPopUp, setShowErrorPopUp] = useState(false);
    const [errorMessage, setErrorMessage]= useState("");

    async function handleCreateUser(){

    //fetch data to server.ts in order to save da info of the new user 
    const response = await fetch("/api/admin/users",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name:userName,
            email:userEmail,
            role:userRole,
            status: userStatus
        })
    })

    const data = await response.json();

    //if saving faild then show pop up error for some seconds
    if(!response.ok){
        setShowErrorPopUp(true);
        setErrorMessage("Eroare la crearea utilizatorului!");
        return;
    }

    

    onCloseModal();
    onUserCreated();
    showTemporaryPassword();
    setTemporaryPassword(data.temporaryPassword);

}

    useEffect(()=>{

            if(!showErrorPopUp) return;

            const timer = setTimeout(()=>{
                setShowErrorPopUp(false);
            },2000);

            return () => clearTimeout(timer);


        }, [showErrorPopUp]);




    return(
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#faf2f2] w-full max-w-md rounded-2xl py-2 gap-5 shadow-[0_0_8px_rgba(255,0,0,0.50)]">
                <div className="flex justify-start items-center gap-2 w-full px-3">
                    <div className="flex items-center justify-center rounded-full py-3 px-3 bg-[#A35C7A]/10">
                        <UserRoundPlus size={25} className="text-[#A35C7A]"/>
                    </div>
                        <div className="flex flex-col justify-center items-start">
                            <p className="text-[#601D49] font-semibold text-lg">Adaugă Utilizator</p>
                            <p className="text-[#601D49] font-light text-xs">Completează datele pentru a creea un utilizator nou.</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 jutify-center items-start w-full px-4">
                       
                        <FormInput
                            label="Nume Complet"
                            placeholder="Introduceți numele utilizatorului"
                            value={userName}
                            onValueChanged={setUserName}

                         />
                         <FormInput
                            label="Adresă Email"
                            placeholder="Introduceți adresa de email"
                            value={userEmail}
                            onValueChanged={setUserEmail}
                         />

                         <div className="flex gap-3 w-full justify-center items-center">
                            <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Rol</p>
                                <CustomDropDown options={roleOptions} selectedOption={userRole} onSelectedOption={setUserRole}/>
                            </div>
                            
                              <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Status</p>
                                <CustomDropDown selectedOption={userStatus} options={statusOptions} onSelectedOption={setUserStatus}/>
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
                                onClick={handleCreateUser}>Creează Utilizator</button>
                          </div>
                     </div>
            </div>
        </div>

      {showErrorPopUp && (<ErrorPopUp errorMessage={errorMessage}/>)}

     </>
    )
}
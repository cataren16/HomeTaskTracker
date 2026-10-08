
"use client";

import {UserRoundPlus} from "lucide-react"
import FormInput from "@/components/form/FormInput"
import CustomDropDown from "../form/CustomDropDown"
import { useEffect, useState } from "react"
import ErrorPopUp from "../feedback/ErrorPopUp";
import { createClient } from "@/lib/supabase/client";

type SelectedUser = {
    id : string,
    name : string, 
    email : string,
    role : string,
    status : string
}

type CreateUserModalProps ={
    onCloseModal : ()=>void;
    onUserEdited : () => void;
    selectedUser : SelectedUser ;
}


export default function EditUserModal({onCloseModal, onUserEdited, selectedUser}: CreateUserModalProps){

    const roleOptions = [
         {id: "MEMBRU", label:"Membru"},
         {id: "ADMIN", label:"Admin"}
    ]

    const statusOptions = [
        {id: "ACTIV", label:"Activ"},
        {id: "INACTIV", label:"Inactiv"}
    ]

    const [userRole, setUserRole] = useState(selectedUser?.role)
    const [userStatus, setUserStatus] = useState(selectedUser?.status)
    const [userName, setUserName] = useState(selectedUser?.name);
    const [userEmail, setUserEmail] = useState(selectedUser?.email);
    const [showErrorPopUp, setShowErrorPopUp] = useState(false);
    const [errorMessage, setErrorMessage]= useState("");
    const [isEditingSelf, setIsEditingSelf] = useState<boolean | null>(null);
    const supabase = createClient();



    async function handleEditUser(id : string){

    //fetch data to server.ts in order to save da info of the new user 
    const response = await fetch(`/api/admin/users/${id}/edit`,{
        method: "PATCH",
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
        setErrorMessage("Eroare la editarea utilizatorului!");
        return;
    }

    

    onCloseModal();
    onUserEdited();


}

    useEffect(()=>{

            if(!showErrorPopUp) return;

            const timer = setTimeout(()=>{
                setShowErrorPopUp(false);
            },2000);

            return () => clearTimeout(timer);


        }, [showErrorPopUp]);


    useEffect(()=>{

        async function checkIfEditingSelf(){

            const {data, error}= await supabase.auth.getUser();

            if(error || !data.user){
                return;
            }

            setIsEditingSelf(data.user.id === selectedUser.id)
        }

        checkIfEditingSelf();
    }, [selectedUser.id]);

    return(
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#faf2f2] w-full max-w-md rounded-2xl py-2 gap-5 shadow-[0_0_8px_rgba(255,0,0,0.50)]">
                <div className="flex justify-start items-center gap-2 w-full px-3">
                    <div className="flex items-center justify-center rounded-full py-3 px-3 bg-[#A35C7A]/10">
                        <UserRoundPlus size={25} className="text-[#A35C7A]"/>
                    </div>
                        <div className="flex flex-col justify-center items-start">
                            <p className="text-[#601D49] font-semibold text-lg">Editează Utilizator</p>
                            <p className="text-[#601D49] font-light text-xs">Actualizează datele utilizatorului modificând câmpurile afisate.</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 jutify-center items-start w-full px-4">
                       
                        <FormInput
                            label="Nume Complet"
                            placeholder="Editați numele utilizatorului"
                            value={userName}
                            onValueChanged={setUserName}

                         />
                         <FormInput
                            label="Adresă Email"
                            placeholder="Editați adresa de email"
                            value={userEmail}
                            onValueChanged={setUserEmail}
                         />
                        {!isEditingSelf ? ( 
                         <div className="flex gap-3 w-full justify-center items-center">
                            <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Rol</p>
                                <CustomDropDown options={roleOptions} selectedOption={userRole} onSelectedOption={setUserRole}/>
                            </div>
                            
                              <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Status</p>
                                <CustomDropDown selectedOption={userStatus} options={statusOptions} onSelectedOption={setUserStatus}/>
                             </div>
                         </div>) : null}
                          <div className="flex gap-5 justify-between items-center w-full">
                            <button 
                                type="button"
                                className="flex-1  bg-[#ecd8e5] rounded-lg text-[#601D49] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md"
                                onClick={onCloseModal}>Anulează</button>
                            <button 
                                type="button"
                                className="flex-1  bg-[#601D49]/50 rounded-lg text-[#FEFCFC] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md"
                                onClick={()=>handleEditUser(selectedUser.id)}>Actualizează Datele</button>
                          </div>
                     </div>
            </div>
        </div>

      {showErrorPopUp && (<ErrorPopUp errorMessage={errorMessage}/>)}

     </>
    )
}
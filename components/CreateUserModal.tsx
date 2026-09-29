


import {UserRoundPlus} from "lucide-react"
import FormInput from "@/components/form/FormInput"
import CustomDropDown from "./CustomDropDown"
import { useState } from "react"

export default function CreateUserModal(){

    const roleOptions = [
         {id: "MEMBRU", label:"Membru"},
         {id: "ADMIN", label:"Admin"}
    ]

    const statusOptions = [
        {id: "ACTIV", label:"Activ"},
        {id: "INACTIV", label:"Inactiv"}
    ]

    const [userRole, setUserRole] = useState(roleOptions[1].id)
    const [userStatus, setUserStatus] = useState(statusOptions[1].id)

    return(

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
                         />
                         <FormInput
                            label="Adresă Email"
                            placeholder="Introduceți adresa de email"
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
                            <button className="flex-1  bg-[#ecd8e5] rounded-lg text-[#601D49] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md">Anulează</button>
                            <button className="flex-1  bg-[#601D49]/50 rounded-lg text-[#FEFCFC] px-2 py-2 text-base font-semibold cursor-pointer hover:shadow-md">Creează Utilizator</button>
                          </div>
                     </div>
            </div>
        </div>
    )
}
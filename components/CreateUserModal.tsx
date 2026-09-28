


import {UserRoundPlus} from "lucide-react"
import FormInput from "@/components/form/FormInput"
import CustomDropDown from "./CustomDropDown"

export default function CreateUserModal(){

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#faf2f2] w-full max-w-md rounded-lg py-2 gap-3 shadow-[0_0_12px_rgba(255,0,0,0.50)]">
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
                                <CustomDropDown/>
                            </div>
                            
                              <div className="flex flex-col items-start justofy-center gap-1 w-full">
                                <p  className="text-[#601D49] text-sm font-semibold">Status</p>
                                <CustomDropDown/>
                            </div>
                         </div>

                     </div>
            </div>
        </div>
    )
}
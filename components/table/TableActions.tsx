'use client'

import {Trash,Pencil} from "lucide-react"
import WarningPopUp from "@/components/WarningPopUp"
import { useState } from "react"

type TableActionsProps ={
    onConfirmDelete: () => Promise<boolean>;
    onEditOption: () => void;
}

export default function TableActions({onConfirmDelete, onEditOption} : TableActionsProps){

    const [deleteOption, setDeleteOption] = useState(false);
    

    return(
        <div className="flex items-center justify-center gap-4 ">
            <button 
                className="flex items-center justify-center cursor-pointer px-2 py-2 bg-[#850000]/10 rounded-lg text-[#850000] hover:text-[#c20b0b]"
                onClick={()=>setDeleteOption(true)}>
                    <Trash size={17}/>
            </button>
            <button 
                className="flex items-center justify-center cursor-pointer px-2 py-2 rounded-lg bg-[#cf8b1c]/10 text-[#cf8b1c] hover:text-[#f1af46]"
                onClick={onEditOption}>
                <Pencil size={20}  />
            </button>
            
            {deleteOption ? <WarningPopUp warningMessage="Sigur stergi utilizatorul?" onClose={()=>setDeleteOption(false)} onConfirm={onConfirmDelete}/> : null}
        </div>
        
    )
}

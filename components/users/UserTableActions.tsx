import TableActions from "../table/TableActions"
import {RotateCcw}  from 'lucide-react'
import { TableActionsProps } from "@/types/tableActions"
import { table } from "console";

type UserTableActions= TableActionsProps & {

    onResetPassword: () => void;
}

export default function UserTableActions({onConfirmDelete, onEditOption, message, onResetPassword} : UserTableActions){

    return(

        <div className="flex justify-center items-center w-full gap-4">
            <TableActions onConfirmDelete={onConfirmDelete} onEditOption={onEditOption} message={message}/>
            <button 
                className="flex items-center justify-center cursor-pointer px-2 py-2 bg-[#EDEDED]/80 rounded-lg text-[#999999] hover:text-[#606060] "
                onClick={onResetPassword}>
                <RotateCcw size={17}/>
             </button>
            
        </div>
    )
}
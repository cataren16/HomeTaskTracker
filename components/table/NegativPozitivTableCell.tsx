
import {CircleX, CircleCheck} from "lucide-react"
type NegativPozitivTableCellProps ={
    stare: boolean;
}


export default function NegativPozitivTableCell({stare}:NegativPozitivTableCellProps){

    return(
        <div className="flex items-center justify-center py-1 ">
            {
                !stare ? <CircleCheck size={20} className="text-[#1F7870]"/> :  <CircleX size={20} className="text-[#850000]"/>
            }
                
        </div>
    )

}
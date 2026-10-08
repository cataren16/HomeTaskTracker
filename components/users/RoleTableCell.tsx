
import {ChessQueen,Users, CircleQuestionMark} from "lucide-react"
type RoleTableCellProps = {
    rol: string;
}
export default function RoleTableCell({rol}:RoleTableCellProps){

    return(
        <div className={`flex justify-center items-center gap-2 rounded-lg px-2 ${rol === 'ADMIN' ? "bg-[#601D49]/20" 
                                                                                            : rol === 'MEMBRU'
                                                                                                ? "bg-[#F3D6DF] text-[#A35C7A]"  : "bg-gray-400 text-gray-800"} py-2`}>
          {rol === 'ADMIN' ? <ChessQueen size={15} strokeWidth={2.5} /> 
                            : rol === 'MEMBRU' 
                                    ?  <Users size={15} strokeWidth={2.5}/> : <CircleQuestionMark size={15} strokeWidth={2.5}/>}
         <p className="text-sm font-semibold">{rol}</p>
        </div>
    )
}
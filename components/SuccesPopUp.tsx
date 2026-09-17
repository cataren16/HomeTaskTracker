
import {CircleCheckBig} from 'lucide-react'
export default function SuccesPopUp(){

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4 ">
            <div className="flex flex-col items-center justify-center bg-white w-full max-w-sm rounded-lg shadow-lg px-3 py-3 gap-3">
            <CircleCheckBig size={40} className='text-[#A35C7A] '/>
            <div className='text-[#616161] font-semibold text-lg'>Taskurile au fost salvate!</div>
            </div>
        </div>
    )
}
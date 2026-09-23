
import {CircleAlert} from 'lucide-react'

type WarningMessage = {
    warningMessage: string;
}

export default function WarningPopUp({warningMessage} : WarningMessage){

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4 ">
            <div className="flex flex-col items-center justify-center bg-[#f2e0d7] w-full max-w-sm rounded-lg px-3 py-3 gap-3 shadow-[0_0_12px_rgba(249,115,22,0.50)]">
            <CircleAlert size={40} className='text-[#e58156] '/>
            <div className='text-[#161616] font-semibold text-lg'>{warningMessage}</div>
            <div className='flex  items-center gap-2 w-full'>
                <button className=' flex flex-1 bg-red-900/30 text-red-800 font-semibold px-3 py-1 rounded-lg items-center justify-center cursor-pointer hover:bg-red-900/20'>
                    NU
                </button>
                <button className=' flex flex-1 bg-green-800/30 text-green-700 font-semibold px-3 py-1 rounded-lg items-center justify-center cursor-pointer hover:bg-green-800/20 '>
                    DA
                </button >
            </div>
            </div>
        </div>
    )
}
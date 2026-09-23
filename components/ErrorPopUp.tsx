
import {CircleAlert} from 'lucide-react'

type ErrorMessage = {
    errorMessage: string;
}

export default function ErrorPopUp({errorMessage}:ErrorMessage){

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#fde9e9] w-full max-w-md rounded-lg px-3 py-3 gap-3 shadow-[0_0_12px_rgba(255,0,0,0.50)]">
                <div className='bg-[#e5b1b1] rounded-2xl py-1 px-1'>
                      <CircleAlert size={40} className='text-[#861515] '/>
                </div>
                <p className='w-full text-center text-[#500404] font-semibold text-md'>
                    {errorMessage}
                 </p>
            </div>
        </div>
    )
}
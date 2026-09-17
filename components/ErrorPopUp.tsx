
import {CircleAlert} from 'lucide-react'

type ErrorMessage = {
    errorMessage: string;
}

export default function ErrorPopUp({errorMessage}:ErrorMessage){

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            <div className="flex flex-col items-center justify-center bg-[#FEFCFC] w-full max-w-md rounded-lg px-3 py-3 gap-3 shadow-[0_0_12px_rgba(187,105,68,0.50)]">
                <div className='bg-[#FFF0E7] rounded-2xl py-1 px-1'>
                      <CircleAlert size={40} className='text-[#B96545] '/>
                </div>
                <p className='w-full text-center text-[#585858] font-light text-md'>
                    {errorMessage}
                 </p>
            </div>
        </div>
    )
}
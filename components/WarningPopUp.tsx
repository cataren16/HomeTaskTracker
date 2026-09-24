

import {CircleAlert} from 'lucide-react'

type WarningMessage = {
    warningMessage: string;
    onClose: () => void;
    onConfirm:  () => Promise<boolean>;
}

export default function WarningPopUp({warningMessage, onClose, onConfirm} : WarningMessage){

   

    return(

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4 ">
            <div className="flex flex-col items-center justify-center bg-[#fef2f7] w-full max-w-sm rounded-lg px-3 py-3 gap-3 shadow-[0_0_15px_rgba(163,92,122,0.65)]">
            <CircleAlert size={40} className='text-[#A35C7A]/50 '/>
            <div className='text-[#A35C7A]/50 font-semibold text-lg text-center'>{warningMessage}</div>
            <div className='flex  items-center gap-2 w-full'>
                <button 
                        className=' flex flex-1 bg-[#ffc8c8] text-[#A94444] font-semibold px-3 py-1 rounded-lg items-center justify-center cursor-pointer hover:bg-red-900/20'
                        onClick={onClose}>
                    NU
                </button>
                <button 
                        className=' flex flex-1 bg-[#327447]/30 text-[#3E7A52] font-semibold px-3 py-1 rounded-lg items-center justify-center cursor-pointer hover:bg-[#327447]/20 '
                        onClick={async () => {
                                const succes = await onConfirm();

                                if (succes) {
                                     onClose();
                                }
                                }}
                    >DA
                </button >
            </div>
            </div>
        </div>
    )
}
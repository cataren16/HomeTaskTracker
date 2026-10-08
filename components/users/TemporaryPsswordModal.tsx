'use client'

import {Check, Copy, X} from 'lucide-react'
import { useState, useEffect } from 'react';

type TemporaryPasswordModalProps ={
    
    onCloseModal : () => void;
    temporaryPassword : string;
}

export default function TemporaryPasswordModal({onCloseModal, temporaryPassword}: TemporaryPasswordModalProps){

    const [copyPassword, setCopyPassword] = useState(false);

    async function handleCopyPassword(){
        await navigator.clipboard.writeText(temporaryPassword);
        setCopyPassword(true);
    }

    useEffect(()=>{

            if(!copyPassword) return;

            const timer = setTimeout(()=>{
                setCopyPassword(false);
            },2000);

            return () => clearTimeout(timer);


     }, [copyPassword]);


    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4 ">
            <div className="flex flex-col items-center justify-center bg-[#FFF3F8] w-full max-w-sm rounded-xl shadow-lg px-5 py-3 gap-3">

                <div 
                    className='flex justify-end items-center w-full'
                    onClick={onCloseModal}>
                    <X size={25}  strokeWidth={2.5}  className='text-[#601D49] cursor-pointer' />
                </div>
            
                <div className="flex items-center justify-center px-1 py-1 bg-[#E2F8E3] rounded-full shadow-[0_0_8px_rgba(48,119,51,0.30)]">
                    <div className="flex items-center justify-center px-2 py-2 bg-[#BBF4BF] rounded-full">
                        <Check size={30} strokeWidth={2.5} className='text-[#307733]'/>
                     </div>
                </div>

                <div className='flex flex-col justify-center items-center'>
                    <p className='font-semibold text-xl text-[#601D49]'>Utilizator creat cu succes</p>
                    <p className='font-light text-xs text-[#601D49]/70'>Copiază parola temporară și transmite-o utilizatorului.</p>
                    <p className='font-light text-xs text-[#601D49]/70'>La prima logare va fi obligat să o schimbe.</p>
                </div>

                <div className='flex flex-col justify-center items-start w-full gap-2'>
                    <p  className='font-semibold text-sm text-[#601D49]'>Parolă Temporară</p>
                    <div className='flex justify-between items-center px-2 py-3 bg-[#A35C7A]/10 w-full rounded-lg border border-[#CCC9C9]'>
                        <p className='font-semibold text-lg text-[#601D49]'>{temporaryPassword}</p>
                        <button 
                            className={`flex gap-2 items-center justify-center ${copyPassword ? `bg-white shadow-lg`: `bg-[#A35C7A]`} rounded-lg px-2 py-2 cursor-pointer`}
                            onClick={handleCopyPassword}>
                            {!copyPassword ? 
                                <>
                                <Copy size={20} className='text-white'/>
                                <p className='font-light text-xs text-white'>Copiază parola</p>
                                </>
                             : 
                                <>
                                 <Check size={20}  className='text-[#A35C7A]'/>
                                <p className='font-semibold text-xs text-[#A35C7A]'>Parolă copiată</p>
                                </>
                                }
                        </button>

                    </div>
                {copyPassword &&  (
                    <div className='flex justify-start items-center px-2 py-2 bg-[#BBF4BF]/30 w-full rounded-lg gap-2'>
                        <div className="flex items-center justify-center px-1 py-1 bg-[#307733]/70 rounded-full">
                            <Check size={10} strokeWidth={2} className='text-[#BBF4BF]'/>
                        </div>
                        <p className='font-light text-xs text-[#307733]/70' >Parola a fost copiată în clipboard.</p>
                    </div>
                )}
                </div>
            </div>
        </div>
    )
}

'use client'

import {UserRound,ChevronDown,ChevronUp} from 'lucide-react'
import { useState } from 'react'

type DropDownOption = {
    id: string;
    label: string;
}

type CustomDropDownProps = {
    options: DropDownOption[];
    onSelectOption: (id: string | null) => void;
    selectedOptionId: string | null;
}

export default function CustomDropDown({
                                        options,
                                        onSelectOption,
                                        selectedOptionId
                                    }: CustomDropDownProps) {

    const [showDropDown, setShowDropDown] = useState(false);
       const selectedOption = options.find(
                                option => option.id === selectedOptionId
                                );
    return(
        <div className={`relative  shadow-[0_0_8px_rgba(163,92,122,0.30)] w-full max-w-80 ${showDropDown ? "rounded-t-xl bg-[#fcf7f8]" : "rounded-xl bg-[#FEFCFC]"}`}>
            <div className={`flex justify-between items-center rounded-xl px-2 py-2 gap-10 m-1  ${showDropDown ? " bg-[#a35c7a00]" : " bg-[#FEFCFC] hover:bg-[#F1DDE2]/20"}`}
                onClick={()=>setShowDropDown(!showDropDown)}>
                
                    <UserRound size={20} strokeWidth={2.5} className='text-[#C89FB0]'/>
                    <p className='text-[#C89FB0] font-semibold text-md'>{selectedOption?.label ?? "Toți utilizatorii"}</p>
             
                {showDropDown ? <ChevronDown size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/> : <ChevronUp size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/>}
            </div>

            {showDropDown && (
                <div className=' absolute flex flex-col gap-1 bg-[#FEFCFC] w-full rounded-b-xl z-50 px-2 py-2'>

                    <button
                        type="button"
                        className="flex gap-2 justify-center items-center text-[#A3728D] px-2 py-2 hover:bg-[#F1DDE2]/50 rounded-lg text-md font-semibold"
                        onClick={() => {onSelectOption(null), setShowDropDown(false)}}
                    >
                        <UserRound size={17} strokeWidth={2.5}/>
                        Toți utilizatorii
                    </button>
                    {
                        options.map((option)=>(
                            <button 
                                    type='button' 
                                    key={option.id}
                                    className=' flex gap-2 justify-center items-center text-[#A3728D] px-2 py-2 hover:bg-[#F1DDE2]/50 rounded-lg text-md font-semibold'
                                    onClick={()=> {onSelectOption(option.id),setShowDropDown(false)}}>
                                    <UserRound size={17} strokeWidth={2.5}/>
                                    {option.label}
                            </button>
                        ))
                    }
                </div>
            )}
            
        </div>
    )
}
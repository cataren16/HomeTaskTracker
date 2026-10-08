
'use client'

import {ChevronDown,ChevronUp} from 'lucide-react'
import { useState } from 'react'

type FilterDropdownOption = {
    id: string;
    label: string;
}

type FilterDropdownProps = {
    options: FilterDropdownOption[];
    onSelectOption: (id: string | null) => void;
    selectedOptionId: string | null;
    allOptionsMessage: string | null;
    Icon: React.ElementType;
}

export default function FilterDropdown({
                                        options,
                                        onSelectOption,
                                        selectedOptionId,
                                        allOptionsMessage,
                                        Icon
                                    }: FilterDropdownProps) {

    const [showDropDown, setShowDropDown] = useState(false);
       const selectedOption = options.find(
                                option => option.id === selectedOptionId
                                );
    return(
        <div className={`relative  shadow-[0_0_8px_rgba(163,92,122,0.30)] w-full max-w-80 ${showDropDown ? "rounded-t-xl bg-[#fcf7f8]" : "rounded-xl bg-[#FEFCFC]"}`}>
            <div className={`flex justify-between items-center rounded-xl px-2 py-2 gap-10 m-1  ${showDropDown ? " bg-[#a35c7a00]" : " bg-[#FEFCFC] hover:bg-[#F1DDE2]/20"}`}
                onClick={()=>setShowDropDown(!showDropDown)}>
                
                    <Icon size={20} strokeWidth={2.5} className='text-[#C89FB0]'/>
                    <p className='text-[#C89FB0] font-semibold text-md'>{selectedOption?.label ?? allOptionsMessage }</p>
             
                {showDropDown ? <ChevronUp size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/> : <ChevronDown size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/>}
            </div>

            {showDropDown && (
                <div className=' absolute flex flex-col gap-1 bg-[#FEFCFC] w-full rounded-b-xl z-50 px-2 py-2 max-h-60 overflow-y-auto'>

                    <button
                        type="button"
                        className="flex gap-2 justify-center items-center text-[#A3728D] px-2 py-2 hover:bg-[#F1DDE2]/50 rounded-lg text-md font-semibold"
                        onClick={() => {onSelectOption(null), setShowDropDown(false)}}
                    >
                        <Icon size={17} strokeWidth={2.5}/>
                         {allOptionsMessage}
                    </button>
                    {
                        options.map((option)=>(
                            <button 
                                    type='button' 
                                    key={option.id}
                                    className=' flex gap-2 justify-center items-center text-[#A3728D] px-2 py-2 hover:bg-[#F1DDE2]/50 rounded-lg text-md font-semibold'
                                    onClick={()=> {onSelectOption(option.id),setShowDropDown(false)}}>
                                    <Icon size={17} strokeWidth={2.5}/>
                                    {option.label}
                            </button>
                        ))
                    }
                </div>
            )}
            
        </div>
    )
}
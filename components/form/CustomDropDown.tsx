
"use client"

import {ChevronDown,ChevronUp, Shovel} from 'lucide-react'
import { useState } from 'react'

type DropDownOption = {
    id: string;
    label: string;
}

type  CustomDropDownProps ={
    options: DropDownOption[],
    selectedOption: string,
    onSelectedOption: (id:string)=>void 
}



export default function CustomDropDown({options,selectedOption,onSelectedOption}:CustomDropDownProps){

    const [showDropDown, setShowDropDown] = useState(false);

    return(
        
        <div className="relative w-full max-w-80">
            <button
                type="button"
                className={`
                    flex justify-between items-center
                    w-full px-8 py-2
                    text-[#601D49]
                    bg-[#FFF9F9]
                    shadow-[0_0_3px_rgba(163,92,122,0.30)]
                    cursor-pointer
                    font-semibold
                    ${showDropDown
                        ? "rounded-t-xl"
                        : "rounded-xl border border-[#E7C9D5]"
                    }
                `}
                onClick={() => setShowDropDown(!showDropDown)}
            >{options.find((option)=> option.id === selectedOption)?.label}
    {showDropDown
        ? <ChevronUp size={20}/>
        : <ChevronDown size={20}/>
    }
            </button>

            {showDropDown && (  
                            <div className='absolute
                                            top-full
                                            -mt-px
                                            left-0
                                            z-50
                                            w-full
                                            bg-[#FEFCFC]
                                            rounded-b-xl
                                            max-h-40
                                            overflow-y-auto
                                            shadow-[0_4px_8px_rgba(163,92,122,0.15)]'>
                                
                                {options
                                    .filter((option)=> option.id!=selectedOption)
                                    .map((option) => (

                                    <button
                                        key={option.id}
                                         type="button"
                                         onClick={() => {onSelectedOption(option.id), setShowDropDown(false)}}
                                         className="
                                            flex
                                            justify-start
                                            items-center
                                            w-full
                                            px-4
                                            py-2
                                            bg-[#FEFCFC]
                                            text-[#601D49]
                                            font-semibold
                                            border-t
                                            border-[#601D49]/10
                                            cursor-pointer
                                        "
                            >{option.label}</button>))}


                                      </div>)

                                }
                                
    </div>
                                  
    
)}
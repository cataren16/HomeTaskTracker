
"use client"

import {ChevronDown,ChevronUp, Shovel} from 'lucide-react'
import { useState } from 'react'
export default function CustomDropDown(){

    const [showDropDown, setShowDropDown] = useState(false);

    return(
        
        <div className={`relative  shadow-[0_0_8px_rgba(163,92,122,0.30)] w-full max-w-80 rounded-xl ${showDropDown ? " bg-[#a35c7a00] " : " bg-[#FEFCFC]"}`}>
            <button
                type="button"
                className={`flex justify-between items-center w-full px-8 py-2 text-[#601D49]   ${!showDropDown ? `border border-[#E7C9D5] bg-[#FFF9F9] rounded-xl` : `bg-[#601D49]/5 rounded-t-xl`}`}
                onClick={()=>setShowDropDown(!showDropDown)}>
                    A
             {showDropDown ? <ChevronUp size={20}/> :  <ChevronDown size={20}/>}
            </button>

            {showDropDown &&(
                <button 
                    className="flex justify-start items-center w-full px-3 py-2  text-[#601D49] hover:bg-[#ecc4de]/8  border-t border-[#601D49]/10 cursor-pointer">
                    Alege 1
                </button>
            )}

        </div>
    )
}
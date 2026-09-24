'use client'

import { useState } from "react"
import {ChevronDown,ChevronUp, CalendarDays} from 'lucide-react'
import RangeCalendar from "./RangeCalendar";

export default function FiltruCalendar (){

    const [showCalendar, setShowCalendar]= useState(false);
    const [selectedStartDay, setSelectedStartDay] = useState<Date | null>(null);
    const [selectedEndDay, setSelectedEndDay] = useState<Date | null>(null);


    function handleRangeChange( newStartDate: Date | null,
                                newEndDate: Date | null){
        setSelectedStartDay(newStartDate);
        setSelectedEndDay(newEndDate);
    }

    return(

    <div className={`relative  shadow-[0_0_8px_rgba(163,92,122,0.30)] w-full max-w-80 ${showCalendar ? "rounded-t-xl bg-[#fcf7f8]" : "rounded-xl bg-[#FEFCFC]"}`}>
            <div className={`flex justify-between items-center rounded-xl px-2 py-2 gap-10 m-1  ${showCalendar ? " bg-[#a35c7a00]" : " bg-[#FEFCFC] hover:bg-[#F1DDE2]/20"}`}
                onClick={()=>setShowCalendar(!showCalendar)}>
                
                    <CalendarDays size={20} strokeWidth={2.5} className='text-[#C89FB0]'/>
                    <p className='text-[#C89FB0] font-semibold text-md'>
                                                                    {selectedStartDay && selectedEndDay
                                                                        ? `${selectedStartDay.toLocaleDateString("ro-RO")} - ${selectedEndDay.toLocaleDateString("ro-RO")}`
                                                                        : selectedStartDay
                                                                            ? selectedStartDay.toLocaleDateString("ro-RO")
                                                                            : "Toate datele"
                                                                    }
                    </p>
             
                {showCalendar ? <ChevronUp size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/> : <ChevronDown size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/>}
             </div>
             {
                showCalendar && (
                    <div className=" absolute flex justify-center items-center z-50">
                        <RangeCalendar startDate={selectedStartDay} endDate={selectedEndDay} onRangeChange={handleRangeChange}/>
                    </div>
                )
             }
     </div>
    )
}
'use client'

import { useState, useEffect, useRef} from "react"
import {ChevronDown,ChevronUp, CalendarDays} from 'lucide-react'
import RangeCalendar from "./RangeCalendar";
import type {RangeCalendarProps} from "@/types/rangeCalendar"


export default function FiltruCalendar ({
    selectedStartDay,
    selectedEndDay,
    onRangeChange
}: RangeCalendarProps){

    const [showCalendar, setShowCalendar]= useState(false);
    const calendarRef = useRef<HTMLDivElement>(null);

    function formatDate(date:Date){
        return date.toLocaleDateString("Ro-ro",{
            day: "numeric",
            month: "short"
        });
    }
    
    useEffect (()=>{

        function handleClickOutside(event : MouseEvent){

            if(calendarRef.current && !calendarRef.current.contains(event.target as Node)){
                setShowCalendar(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () =>{
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, []);

   

    return(

    <div 
        ref={calendarRef}
        className={`relative  shadow-[0_0_8px_rgba(163,92,122,0.30)] w-full max-w-80 ${showCalendar ? "rounded-t-xl bg-[#fcf7f8]" : "rounded-xl bg-[#FEFCFC]"}`}>
            <div className={`flex justify-between items-center rounded-xl px-2 py-2 gap-10 m-1  ${showCalendar ? " bg-[#a35c7a00]" : " bg-[#FEFCFC] hover:bg-[#F1DDE2]/20"}`}
                onClick={()=>setShowCalendar(!showCalendar)}>
                
                    <CalendarDays size={20} strokeWidth={2.5} className='text-[#C89FB0]'/>
                    <p className='text-[#C89FB0] font-semibold text-md'>
                                                                    {selectedStartDay && selectedEndDay
                                                                        ? `${formatDate(selectedStartDay)} - ${formatDate(selectedEndDay)}`
                                                                        : selectedStartDay
                                                                            ? formatDate(selectedStartDay)
                                                                            : "Toate datele"
                                                                    }
                    </p>
             
                {showCalendar ? <ChevronUp size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/> : <ChevronDown size={20} strokeWidth={2.5} className='text-[#A35C7A]/70 '/>}
             </div>
             {
                showCalendar && (
                    <div className=" absolute flex justify-center items-center z-50">
                        <RangeCalendar selectedStartDay={selectedStartDay} selectedEndDay={selectedEndDay} onRangeChange={onRangeChange}/>
                    </div>
                )
             }
     </div>
    )
}
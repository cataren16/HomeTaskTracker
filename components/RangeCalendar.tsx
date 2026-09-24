'use client'
import { useState } from "react";
import {ChevronRight, ChevronLeft, Key} from 'lucide-react'


type RangeCalendar ={
    startDate: Date | null
    endDate: Date | null
    onRangeChange: (startDate: Date | null, endDate: Date | null) => void
}

export default function RangeCalendar({
        startDate, 
        endDate,
        onRangeChange}: RangeCalendar){

   

    const weekDays =  ["L", "M", "M", "J", "V", "S", "D"];

    const months = [
        "Ianuarie",
        "Februarie",
        "Martie",
        "Aprilie",
        "Mai",
        "Iunie",
        "Iulie",
        "August",
        "Septembrie",
        "Octombrie",
        "Noiembrie",
        "Decembrie"
        ];

    const initialDate = startDate ?? new Date();

    const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());

   


    const numberOfDays = new Date(currentYear, currentMonth+1, 0).getDate();
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
    const emptyDays = (firstDayOfWeek + 6) % 7;

    const startEmptySlots = Array(emptyDays).fill(null);
    const days = Array.from(
        {length: numberOfDays},
        (_,index)=> index+1
    );
    const endEmptySlots = Array(42-days.length-startEmptySlots.length).fill(null);

    function nextMonth(){

        if(currentMonth < 11 ){
            setCurrentMonth(currentMonth+1);
        } else
        {
         setCurrentMonth(0) ;
         setCurrentYear(currentYear+1);
        }
    }

    function previousMonth(){

        if(currentMonth >0 ){
            setCurrentMonth(currentMonth-1);
        } else
        {
         setCurrentMonth(11) ;
         setCurrentYear(currentYear-1);
        }
    }

    function selectDay(day: number) {
    const clickedDate = new Date(currentYear, currentMonth, day);

    // Primul click SAU avem deja un interval complet
    if (startDate === null || endDate !== null) {
        onRangeChange(clickedDate, null);
        return;
    }

    // Avem deja startDate și acesta este al doilea click
    if (clickedDate < startDate) {
        onRangeChange(clickedDate, startDate);
    } else {
        onRangeChange(startDate, clickedDate);
    }
}

function isDayInRange(day: number) {
    const cellDate = new Date(currentYear, currentMonth, day);

    if (startDate === null) {
        return false;
    }

    // A fost selectată doar prima zi
    if (endDate === null) {
        return cellDate.getTime() === startDate.getTime();
    }

    // Avem interval complet
    return cellDate >= startDate && cellDate <= endDate;
}

    
    return(
        <div className="flex flex-col justify-center items-stretch bg-[#FEFCFC] gap-2 py-2 px-2  mx-auto rounded-2xl shadow-[0_0_15px_rgba(163,92,122,0.35)] w-full max-w-[350px]">
            <div className="flex justify-between gap-5 ">
                <button type="button" onClick={previousMonth}>
                    <ChevronLeft size={25} strokeWidth={3} className=" cursor-pointer text-[#A35C7A]" />
                </button>
                
                <div className="font-semibold text-lg  text-[#616161]">{months[currentMonth]}  {currentYear}</div>
                 <button type="button" onClick={nextMonth}>
                    <ChevronRight size={25} strokeWidth={3} className=" cursor-pointer text-[#A35C7A]"/>
                </button>
            </div>
            
        <div className=" grid grid-cols-7 justify-items-center gap-3 ">
            {weekDays.map((weekDay, index) => (
                <div key={index} className=" flex items-center justify-center h-6 w-6 text-[#A35C7A] font-medium">{weekDay}</div>
                ))}
           {startEmptySlots.map((_, index) => (
            <div key={`empty-${index}`} className="flex items-center justify-center h-6 w-6"></div>
            ))}
            {days.map((day) => (
            <div 
                key={day} 
                className={`flex items-center justify-center h-8 w-8 cursor-pointer font-medium  text-[#616161] ${isDayInRange(day) ? "bg-[#A35C7A] text-white rounded-2xl shadow-[0_0_12px_rgba(163,92,122,0.40)]" : ""}`}
               onClick={() => selectDay(day)}
            >{day}</div>
            ))}
            {endEmptySlots.map((_, index) => (
            <div key={`end-empty-${index}`}  className="flex items-center justify-center h-6 w-6"></div>
            ))}
        </div>
        </div>
    )
}
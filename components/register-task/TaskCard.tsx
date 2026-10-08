'use client'

import {CircleCheckBig} from 'lucide-react'
import { useState } from 'react';
import {
    Trash2,
    Bath,
    Utensils,
    Circle,
    BedDouble,
    Sparkles,
    Wind
} from "lucide-react";

const activityIconRegistry = {
     trash: Trash2,
    bath: Bath,
    dishes: Utensils,
    vacuum: Wind,
    mop: Sparkles,
    bed: BedDouble,
};

type TaskCardProps={
    id: string, 
    name: string;
    description: string;
    daily_limit: number|null;
    icon_key: string;
    onSelectedTask : (id: string) => void;
    selected: boolean;
    count: number;
}

export default function TaskCard({
    id,
    name,
    description,
    daily_limit,
    icon_key,
    onSelectedTask,
    selected,
    count,
    
}: TaskCardProps){

       const Icon = activityIconRegistry[icon_key as keyof typeof activityIconRegistry] ?? Circle
      
    return(
        <div className='flex relative bg-[#FEFCFC] justify-between rounded-lg shadow-md w-full px-3 py-3 gap-3 cursor-pointer hover:shadow-lg hover:bg-[#A35C7A]/5'
         onClick={()=>onSelectedTask(id)}>
            <div className='flex items-center justify-center bg-[#A35C7A]/50 py-3 px-4 rounded-lg'>
                <Icon size={20} className='text-[#FFF5F5]'/>
            </div>
            <div className='flex flex-col flex-1 justify-center items-start gap-1 '>
                <h1 className='font-bold text-md  text-[#616161] '>{name}</h1>
                <p className='text-xs font-medium text-[#7C7C7C]'>{description}</p>
            </div>
            <div className='flex flex-col items-center justify-center gap-1 bg-[#A35C7A]/10 rounded-lg px-2 py-2'>
                <p className='text-xs font-medium text-[#7C7C7C]'>Realizat / Limită</p>
                <p className='text-xs font-semibold text-[#7C7C7C]'>{count} / {daily_limit ?? "Ꝏ"}</p>
            </div>  
            {selected &&(
                <div className='absolute inset-0 bg-[#C890A7]/25 w-full h-full rounded-lg '>
                    <CircleCheckBig size={22}   strokeWidth={2.5} className='absolute -top-2 -right-1 text-[#A35C7A]'/>
                </div>
                
            )}    
        </div>
    );
}
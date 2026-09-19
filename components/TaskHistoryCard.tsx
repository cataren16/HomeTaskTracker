
import {CalendarCheck2, User,Clock,Pencil,Trash} from 'lucide-react'

type loadTask={
    user_name : string,
    created_at : string,
    activity_name : string,
    icon_key : string
}

import {
    Trash2,
    Bath,
    Utensils,
    Circle,
    BedDouble,
    Sparkles,
    Wind
} from "lucide-react";

const lastDoneActivityIcon = {
     trash: Trash2,
    bath: Bath,
    dishes: Utensils,
    vacuum: Wind,
    mop: Sparkles,
    bed: BedDouble,
};

export default function TaskHistoryCard({
    user_name,
    created_at,
    activity_name,
    icon_key
}:loadTask){

     const Icon = lastDoneActivityIcon[icon_key as keyof typeof lastDoneActivityIcon ] ?? Circle

    return(
        <div className=" flex justify-start items-center bg-[#FEFCFC] shadow-[0_0_12px_rgba(163,92,122,0.30)] rounded-xl px-2 py-2 gap-3">
            <div className=' flex justify-center items-center bg-[#A35C7A]/50 py-2 px-3 rounded-lg h-full'>
                <Icon size={30} className='text-[#FFF5F5]'/>
            </div>
            <div className='flex flex-col flex-1 self-stretch  justify-center gap-2'>
                <p className='text-black font-semibold text-lg'>{activity_name}</p>
                <div className='flex justify-start items-center gap-1'>
                    <User size={18} className='text-[#A35C7A]'/>
                    <p className='text-sm font-light text-[#979797]'>Înregistrat de:</p>
                    <p className='text-sm  text-[#2b2a2a] font-semibold'>{user_name}</p>
                </div>
                <div className='flex justify-start items-center gap-1'>
                   <Clock size={18} className='text-[#A35C7A]'/>
                    <p className='text-sm font-light text-[#979797]'>Înregistrat la:</p>
                    <p className='text-sm font-semibold text-[#A35C7A]'>{new Date(created_at).toLocaleTimeString("ro-RO", {
                                                                                hour: "2-digit",
                                                                                minute: "2-digit",
                                                                                timeZone: "Europe/Bucharest"
                                                                            })}</p>
                </div>
            </div>
            <div className='flex flex-col w-24 shrink-0  justify-center items-center gap-5 '>
                <button type='button' className='flex justify-center items-center gap-1 px-2 py-2 bg-[#A35C7A] w-full rounded-lg cursor-pointer hover:bg-[#A35C7A]/50'>
                    <Pencil size={15}/>
                    Edit
                </button>

                <button type='button' className='flex justify-center items-center gap-1 px-2 py-2 bg-[#A35C7A] w-full rounded-lg cursor-pointer  hover:bg-[#A35C7A]/50'>
                    <Trash  size={15}/>
                    Delete
                </button>
            </div>


        </div>
    )
}
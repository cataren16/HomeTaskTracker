

import { ClockAlert,CalendarCog,User} from 'lucide-react'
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

type lastDoneTaskCard ={
    user_name: string | null,
    data_efectuarii: string | null,
    icon_key: string | null,
    activity_name: string | null
    activity_done: boolean
}

export default function LastDoneActivitiesCard({
    user_name,
    data_efectuarii,
    icon_key,
    activity_name,
    activity_done
}: lastDoneTaskCard){

    const Icon = lastDoneActivityIcon[icon_key as keyof typeof lastDoneActivityIcon ] ?? Circle

    const today = new Date();

    today.setHours(12, 0, 0, 0);
    const taskDate = data_efectuarii 
        ? new Date (data_efectuarii + "T12:00:00")
        : null;

    const daysSince = taskDate
    ? Math.round((today.getTime() - taskDate.getTime()) / 86400000)
    : null;


return(
    <div className={`flex bg-[#FEFCFC] justify-start rounded-lg shadow-md w-full px-2 py-2 gap-2 cursor-pointer hover:shadow-lg ${activity_done ? `hover:bg-[#A35C7A]/5` : `hover:bg-[#545353]/15`} `}>
       <div className={`flex items-center justify-center py-3 px-4 rounded-lg ${activity_done ? ` bg-[#A35C7A]/50` : ` bg-[#a5a5a5]`}`}>
                < Icon size={40} className='text-[#FFF5F5]'/>
        </div>
        <div  className='flex flex-col w-full gap-1'>
            <div className='flex justify-between items-center'>
                <p className='text-black font-semibold text-md'>{activity_name}{activity_done}</p>
                <div className={`flex items-center justify-center gap-1 px-2 py-0.5 rounded-lg ${activity_done ? `bg-[#A35C7A]/10` : ` bg-[#7f7b7d]/10`}`}>
                    < ClockAlert size={15} className={`${activity_done ? `text-[#A35C7A]` : `text-[#6d6b6b]`}`}/>
                    <p className={`text-xs font-light ${activity_done ? `text-[#A35C7A]` : `text-[#6d6b6b]`}`}>{daysSince === null
                                                                            ? "Niciodată"
                                                                            : daysSince === 0
                                                                            ? "Astăzi"
                                                                            : daysSince === 1
                                                                                ? "Ieri"
                                                                                : `Acum ${daysSince} zile`}</p>
                </div>
            </div>
            <p className=' text-sm font-light text-[#979797]'>Ultima data</p>
            <div className={`flex gap-2 justify-center items-center rounded-lg px-1 py-0.5 ${activity_done ? `bg-[#A35C7A]/10` : ` bg-[#7f7b7d]/10`}`}>
                <CalendarCog size={16} className={`${activity_done ? `text-[#A35C7A]` : `text-[#5e5d5d]`}`}/>
                <p className={`font-semibold text-sm ${activity_done ? `text-[#A35C7A]` : `text-[#706f6f]`}`}>{data_efectuarii
                                                                            ? new Date(data_efectuarii + "T12:00:00").toLocaleDateString("ro-RO", {
                                                                            day: "numeric",
                                                                            month: "long",
                                                                            year: "numeric"
                                                                        })
                                                                        : "Nu a fost efectuată"}</p>
            </div>
            <div className='flex items-center gap-1'>
                <User size={20} className={`${activity_done ? `text-[#A35C7A]` : `text-[#5e5d5d]`}`}/>
                <p className='relative top-1 text-sm font-light text-[#979797]'>De catre: {user_name ?? "-"}</p>
            </div>

        </div>
    </div>
)
}
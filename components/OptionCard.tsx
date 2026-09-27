import type { LucideIcon} from "lucide-react";
import {ChevronRight } from 'lucide-react'
import Link from "next/link";

type OptionCardProps ={
    background: string;
    text: string;
    icon: LucideIcon;
    href: string;
    textSecundar: string;
   
};

export default function OptionCard({
    background,
    text,
    icon,
    href,
    textSecundar
  
}: OptionCardProps){

    const Icon = icon;
    return(
        <Link href={href} className="block w-full max-w-150">
        <div className={`flex items-center justify-between ${background} rounded-lg w-full  p-4 shadow-md hover:shadow-lg cursor-pointer transition-shadow duration-200 gap-2`}>
            <div className="flex gap-2">
            <div className={`flex justify-center items-center rounded-xl bg-white/20 px-3 py-2`}>
                 <Icon size={24}/>
            </div>
            <div className="flex flex-col justify-center items-start">
                <p className="text-lg text-[#FFF5F5] font-semibold">{text}</p>
                <p className="text-sm text-[#FFF5F5] font-light">{textSecundar}</p>
            </div>
            </div>
            <ChevronRight  size={25}/>
        </div>
        </Link>

    );
}
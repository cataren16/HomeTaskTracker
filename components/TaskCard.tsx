import type { LucideIcon } from "lucide-react";

type TaskCardProps ={
    background: string;
    text: string;
    icon: LucideIcon;
};

export default function TaskCard({
    background,
    text,
    icon,
}: TaskCardProps){

    const Icon = icon;
    return(
        <div className={`flex items-center justify-center ${background} rounded-lg w-full max-w-md p-6 text-lg text-[#FFF5F5] font-semibold shadow-md hover:shadow-lg cursor-pointer transition-shadow duration-200 gap-2`}>
        <Icon size={24}/>
        {text}</div>

    );
}
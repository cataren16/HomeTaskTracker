import type { LucideIcon } from "lucide-react";
import Link from "next/link";

type OptionCardProps ={
    background: string;
    text: string;
    icon: LucideIcon;
    href: string;
};

export default function OptionCard({
    background,
    text,
    icon,
    href
}: OptionCardProps){

    const Icon = icon;
    return(
        <Link href={href} className="block">
        <div className={`flex items-center justify-center ${background} rounded-lg w-full max-w-md p-6 text-lg text-[#FFF5F5] font-semibold shadow-md hover:shadow-lg cursor-pointer transition-shadow duration-200 gap-2`}>
        <Icon size={24}/>
        {text}</div>
        </Link>

    );
}
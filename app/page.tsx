"use client"


import { HousePlus, HouseHeart, ClockAlert } from "lucide-react";
import OptionCard from "@/components/layout/OptionCard";
import { createClient } from "@/lib/supabase/client";
import Header from "@/components/layout/Header";
import { useRouter } from "next/navigation";
import useAccessGuard from "@/hooks/useAccessGuard";


export default function Home() {

  useAccessGuard();
  


  return (
   <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5">
    <Header/>
   <div className="flex flex-col gap-8 mx-4 my-4 ">
    <div className="flex flex-col items-center gap-4">
      <OptionCard
            background="bg-[#E2B4BD]"
            text="Marchează Task"
            icon={HousePlus}
            href="/register-task"
            textSecundar="Adaugă o activitate nouă"
         
            />

      <OptionCard
            background="bg-[#C890A7]"
            text="Istoric Task"
            icon={HouseHeart}
            href="/tasks-history"
            textSecundar="Vezi toate activitățile"
        
            />
      <OptionCard
            background="bg-[#A35C7A]"
            text="Utimele dati"
            icon={ClockAlert}
             href="/last-done"
             textSecundar="Când a fost făcut ultima dată?"
           
            />
    </div>
   </div>
   </div>
  );
}

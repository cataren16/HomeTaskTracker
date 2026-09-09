"use client"


import { HousePlus, HouseHeart, ClockAlert } from "lucide-react";
import TaskCard from "@/components/TaskCard";
import supabase from "@/lib/supabase";
import Header from "@/components/Header";
import { useEffect } from "react";
import { useRouter } from "next/navigation";


export default function Home() {

  const router = useRouter();
  useEffect(()=>{

    async function checkAccess(){
    const {data} = await supabase.auth.getUser();

    if(!data.user){
      router.push("login");
      return;}

    const {data: userProfile, error: profileError }= await supabase
      .from("Utilizatori")
      .select("*")
      .eq("id",data.user.id)
      .single()

    if(!userProfile || profileError){
      await supabase.auth.signOut();
      router.push("/login");
      return;
    }

    if(userProfile.status === "INACTIV"){
      await supabase.auth.signOut();
      router.push("/login");
      return;
    }

    if(userProfile.trebuie_schimbata_parola){
      router.push("/change-password");
      return;
    }

    }

    checkAccess();

  },[]);


  return (
   <div className="w-screen h-screen bg-[#FBF5E5]">
    <Header/>
   <div className="flex flex-col gap-8 mx-4 my-4 ">
    <div className=" flex flex-row justify-between items-center">

    </div>
    <div className="flex flex-col items-center gap-4">
      <TaskCard
            background="bg-[#E2B4BD]"
            text="Inregistreaza Task"
            icon={HousePlus}/>
      <TaskCard
            background="bg-[#C890A7]"
            text="Istoric Task"
            icon={HouseHeart}/>
      <TaskCard
            background="bg-[#A35C7A]"
            text="Utimele dati"
            icon={ClockAlert}/>
    </div>
   </div>
   </div>
  );
}

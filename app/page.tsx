
import { HousePlus, HouseHeart, ClockAlert } from "lucide-react";
import TaskCard from "@/components/TaskCard";
import supabase from "@/lib/supabase";



export default async function Home() {
  const {data, error} = await supabase
    .from("test_items")
    .select("*");
    console.log(data);
    console.log(error);
  return (
   <div className="flex flex-col gap-8 mx-4 my-4">
    <div className=" flex flex-row justify-between items-center">
      <div>Home task Tracker</div>
      <div className=" flex flex-row gap-2">
      <div>Icon Admin</div>
      <div>Logo Nume</div>
      </div>
    </div>
    <div className="flex flex-col items-center gap-4">
      <TaskCard
            background="bg-lime-300"
            text="Inregistreaza Task"
            icon={HousePlus}/>
      <TaskCard
            background="bg-green-500"
            text="Istoric Task"
            icon={HouseHeart}/>
      <TaskCard
            background="bg-emerald-200"
            text="Utimele dati"
            icon={ClockAlert}/>
    </div>
   </div>
  );
}

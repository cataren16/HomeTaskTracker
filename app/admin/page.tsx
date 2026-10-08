import Header from "@/components/layout/Header"
import OptionCard from "@/components/layout/OptionCard"
import { UserRoundCog, HousePlus } from "lucide-react"

export default function adminDashboard(){
    return(
         <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5">
             <Header/>
              <div className="flex flex-col gap-8 mx-4 my-4 ">
                <OptionCard
                    background="bg-[#B95E82]"
                    text="Utilizatori"
                     icon={UserRoundCog}
                     href="admin/users"
                    textSecundar="Creează și editează bd utilizatori"
         

                />
                <OptionCard
                    background="bg-[#601D49]"
                    text="Activitati"
                     icon={HousePlus}
                     href="admin/activities"
                    textSecundar="Creează și editează bd avtivitati"
         

                />
              </div>
         </div>
    )
}
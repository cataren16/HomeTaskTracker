
import { activityIcons } from "@/config/activityIcons";
type ActivityTableCellProps = {

    name : string;
    icon_key : string;
}

export default function ActivityTableCell({name, icon_key}:ActivityTableCellProps){

    const Icon = activityIcons[icon_key as keyof typeof activityIcons].icon ?? activityIcons.default.icon;
    return(

        <div className="flex justify-start items-center gap-3 px-1 py-1">

            <div className=' flex justify-center items-center bg-[#A35C7A]/50 py-1 px-1 rounded-lg '>
                <Icon size={20} className='text-[#FFF5F5]'/>
            </div>
            
              <p className="text-md font-semibold">{name}</p>
        </div>
    )
}
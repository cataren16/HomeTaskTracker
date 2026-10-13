
import {Infinity} from 'lucide-react'

type ActivityTableDailyLimitProps ={
    number : number
}

export default function ActivityTableDailyLimit({number}:ActivityTableDailyLimitProps){

    return(
        
        <div className="flex justify-center items-center ">
            <div className="flex justify-center items-center bg-[#F3D6DF] px-3 py-2 rounded-full">
                {
                    number ? (
                        <p className="text-md font-semibold ">{number}</p>
                    ) :

                    (
                        <Infinity size={17} />
                    )
                }
                
            </div>
              
        </div>
    )
}
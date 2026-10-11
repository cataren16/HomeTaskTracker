

type ActivityTableDescriptionProps ={
    text : string;
}


export default function ActivityTableDesciption({text}:ActivityTableDescriptionProps){

    return(

        <div className="flex justify-start items-center gap-3 px-1 py-1">
              <p className="text-md font-semibold ">{text}</p>
        </div>
    )
}
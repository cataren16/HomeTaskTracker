
type ActivityTableCellProps = {

    name : string;
}

export default function ActivityTableCell({name}:ActivityTableCellProps){

    return(

        <div className="flex justify-start items-center gap-3 px-1 py-1">
            
              <p className="text-md font-semibold">{name}</p>
        </div>
    )
}
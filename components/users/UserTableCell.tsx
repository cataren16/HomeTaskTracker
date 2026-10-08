


type UserTableCellProps = {
    name: string;
    email: string;
}

export default function UserTableCell({name,email}:UserTableCellProps){

    return(
        <div className="flex justify-start items-center gap-3 px-1 py-1">
            <div className="h-11 w-11 rounded-full  bg-[#F3D6DF] text-[#A35C7A] flex items-center justify-center font-semibold shrink-0">
                {name.slice(0,2).toUpperCase()}
            </div>
            <div className="flex flex-col items-start justify-center">
              <p className="text-md font-semibold">{name}</p>
              <p className="text-sm font-light">{email}</p>
           </div>
        </div>
    )
}
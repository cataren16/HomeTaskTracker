


type StatusTableCellProps = {
    status: string;
}



export default function StatusTableCell({status}: StatusTableCellProps){

    return(
        <div className={`flex justify-center items-center rounded-lg gap-2 py-1 ${status === 'ACTIV' ?  `bg-[#3AB0A6]/20 text-[#2C8981]` 
                                                                                                        :status === 'INACTIV' 
                                                                                                            ? `bg-[#850000]/20 text-[#850000]` : `bg-[#717171]/20 text-[#717171] `}`}>
             <span className={`w-2 h-2 rounded-full ${status === 'ACTIV'    
                                                            ? `bg-[#3AB0A6]` :status === 'INACTIV' 
                                                                 ? `bg-[#850000] ` : `bg-[#717171]  `}`} />
            <p className=" text-xs font-semibold">{status}</p>
        </div>
    )

}
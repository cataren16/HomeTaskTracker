import { ReactNode } from "react";

type TableRow = {
    id: string;
    cells: ReactNode[];
}

type CustomTableProps = {
    columns: string[];
    rows: TableRow[];
};

export default function CustomTable({
                columns,
                rows }: CustomTableProps){

    return(
        <table className=" w-full text-center shadow-[0_0_12px_rgba(163,92,122,0.30)] ">
            <thead >
                <tr className="bg-[#A35C7A]/10  text-[#A35C7A] ">
                {
                    columns.map((column)=>(
                        <th 
                            key={column}
                            className="px-3 py-3">{column}</th>
                    ))
                }
                </tr>
            </thead>

            <tbody>
                {rows.map((row)=>(
                        <tr key={row.id}>
                            {row.cells.map((cell,index)=>(
                                <td 
                                    className="px-2 py-2 text-[#601D49] "
                                    key={index}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))
                }
            </tbody>



        </table>
    )
}
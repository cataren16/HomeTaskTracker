'use client'
import CustomTable from "@/components/table/CustomTable"
import supabase from "@/lib/supabase";
import { useState, useEffect } from "react";
import UserTableCell from "@/components/table/UserTableCell";
import RoleTableCell from "@/components/table/RoleTableCell";
import StatusTableCell from "@/components/table/StatusTableCell";
import NegativPozitivTableCell from "@/components/table/NegativPozitivTableCell"

type AdminUser = {
    p_id: string;
    p_name: string;
    p_rol: string;
    p_status: string;
    p_trebuie_schimbata_parola: boolean;
    p_email: string;
};

const columns = [
    "Utilizator",
    "Rol",
    "Status",
    "Parolă",
    "Acțiuni"
];


export default function Users(){

    const [users, setUsers] = useState<AdminUser[]>([]);

    async function loadUsers(){

        const {data, error} = await supabase.rpc("get_all_users");

        if(error){
            console.error(error.message);
            return;
        }

        setUsers(data ?? []);
    }

    useEffect(() => {
        loadUsers();
    }, []);


    
    const rows = users.map((user)=>({
        id: user.p_id,
        cells: [
            <UserTableCell name={user.p_name} email={user.p_email}/>,
            <RoleTableCell rol={user.p_rol}/>,
            <StatusTableCell status={ user.p_status}/>,
            <NegativPozitivTableCell stare={  user.p_trebuie_schimbata_parola}/>,
            <button key={`actions-${user.p_id}`}>
                buton-actiune
            </button>
        ]
    }));
    return(
        <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5 px-5 py-5">
            <div className="flex justify-center items-center px-5 py-5 w-full ">
            <CustomTable
                columns={columns}
                rows={rows}/>
            </div>
        </div>
    )
}
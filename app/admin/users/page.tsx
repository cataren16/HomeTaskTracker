'use client'
import CustomTable from "@/components/table/CustomTable"
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";
import UserTableCell from "@/components/users/UserTableCell";
import RoleTableCell from "@/components/users/RoleTableCell";
import StatusTableCell from "@/components/table/StatusTableCell";
import NegativPozitivTableCell from "@/components/table/NegativPozitivTableCell"
import Header from "@/components/layout/Header";
import {Plus} from "lucide-react"
import CreateUserModal from "@/components/users/CreateUserModal"
import TemporaryPasswordModal from "@/components/users/TemporaryPsswordModal";
import EditUserModal from "@/components/users/EditUserModal";
import UserTableActions from "@/components/users/UserTableActions";
import ErrorPopUp from "@/components/feedback/ErrorPopUp";




type AdminUser = {
    p_id: string;
    p_name: string;
    p_rol: string;
    p_status: string;
    p_trebuie_schimbata_parola: boolean;
    p_email: string;
};

type SelectedUser = {
    id : string,
    name : string, 
    email : string,
    role : string,
    status : string
}

const columns = [
    "Utilizator",
    "Rol",
    "Status",
    "Parolă Schimbată",
    "Acțiuni"
];


export default function Users(){

    const [users, setUsers] = useState<AdminUser[]>([]);
    const [showAddUserModal, setShowAddUserModal]= useState(false);
    const [showEditUserModal, setShowEditUserModal] = useState(false);
    const [showTemporaryPassword, setShowTemporaryPassword] = useState(false);
    const [temporaryPassword, setTemporaryPassword] = useState("");
    const [selectedUser, setSelectedUser] = useState<SelectedUser | null>(null);
    const [showErrorModal, setErrorModal]= useState(false);
    const [messageError, setMessageError]=useState("");
    const supabase = createClient();

    async function loadUsers(){

        const {data, error} = await supabase.rpc("get_all_users");

        if(error){
            setMessageError(error.message);
            setErrorModal(true);
            return;
        }

        setUsers(data ?? []);
    }


    async function handleDeactivateAccount(id : string){

        //send the request for changing the status's user 

        const response = await fetch(`/api/admin/users/${id}/deactivate`,{
            method: "PATCH"
        })

        const data = await response.json();

        if (!response.ok) {
            setMessageError(data.console);
            setErrorModal(true);
            return false;
        }

        loadUsers();

        return true;

    }

    async function handleResetPasswordAccount(id: string){

        const response = await fetch(`/api/admin/users/${id}/reset-password`,{
            method: "PATCH"
        })

        const responseText = await response.text();

        console.log("STATUS:", response.status);
        console.log("RAW RESPONSE:", responseText);

        const data = responseText
            ? JSON.parse(responseText)
            : null;

        if (!response.ok) {
            setMessageError(data.error);
            setErrorModal(true);
            return ;
        }

        setTemporaryPassword(data.temporaryPassword);
        setShowTemporaryPassword(true);

        loadUsers();

    }

    useEffect(() => {
        loadUsers();
    }, []);

        useEffect(()=>{

            if(messageError === null) return;

            const timer = setTimeout(()=>{
                setErrorModal(false);
                setMessageError("");
            },1000);

            return () => clearTimeout(timer);


        }, [messageError]);


    
    const rows = users.map((user)=>({
        id: user.p_id,
        cells: [
            <UserTableCell name={user.p_name} email={user.p_email}/>,
            <RoleTableCell rol={user.p_rol}/>,
            <StatusTableCell status={ user.p_status}/>,
            <NegativPozitivTableCell stare={  user.p_trebuie_schimbata_parola}/>,
            <UserTableActions 
                onConfirmDelete={() => handleDeactivateAccount(user.p_id)} 
                message="Ești sigur că vrei să dezactivezi contul?"
                onEditOption={()=>{
                    
                    setSelectedUser({
                        id: user.p_id,
                        name: user.p_name,
                        email: user.p_email,
                        role: user.p_rol,
                        status: user.p_status
                    })
                    
                    setShowEditUserModal(true)}}
                onResetPassword={()=>handleResetPasswordAccount(user.p_id)}/>
        ]
    }));
    return(
        <div className="flex flex-col items-center w-full min-h-screen bg-[#FFF7F5] gap-5 ">
            <Header/>
            <div className="flex flex-col justify-center items-end px-5 py-5 w-full gap-5">
                <button 
                    className=" flex items-center justify-center gap-2 bg-[#A35C7A] px-5 py-2 rounded-lg hover:bg-[#A35C7A]/50 hover:text-[#A35C7A] text-[#FFF7F5] cursor-pointer"
                    onClick={()=>setShowAddUserModal(true)}>
                    <Plus size={20} strokeWidth={2.5} />
                    <p className="text-sm font-semibold ">Utilizator Nou</p>
                </button>
            <div className="w-full overflow-x-auto  rounded-2xl shadow-[0_0_12px_rgba(163,92,122,0.30)]">
            <div className="min-w-[750px] px-2 py-2">
            <CustomTable
                columns={columns}
                rows={rows}/>
            </div>
            </div>
            </div>
            {showAddUserModal && <CreateUserModal 
                                    onCloseModal={()=>setShowAddUserModal(false)} 
                                    onUserCreated={loadUsers} 
                                    showTemporaryPassword={()=>setShowTemporaryPassword(true)}
                                    setTemporaryPassword={setTemporaryPassword}/>}
            {showTemporaryPassword && <TemporaryPasswordModal 
                                    temporaryPassword={temporaryPassword}
                                    onCloseModal={() => setShowTemporaryPassword(false)}/>}
            {showEditUserModal && selectedUser ? <EditUserModal 
                                    onCloseModal={()=>setShowEditUserModal(false)}
                                    onUserEdited={loadUsers}
                                    selectedUser={selectedUser}
                                    /> : null}
            {showErrorModal && <ErrorPopUp errorMessage={messageError}/> }
        </div>
    )
}


import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";


export async function PATCH(
        request : Request,
        {params}:{params: Promise<{id:string}> }
){

    const {id} = await params;
    const body = await request.json();

    const {
        name,
        email,
        role,
        status, 
    } = body;


    //verify the identify of user doing the request

    
    const supabase = await createClient();


    const {
            data: { user },
            error: userError
        } = await supabase.auth.getUser();

    if (userError || !user) {
            return NextResponse.json(
                { error: "Utilizator neautentificat!" },
                { status: 401 }
            );
     }

       //Extract user data from Utilziatori table 

       const {data: userProfile, error: profileError}= await supabase
            .from("Utilizatori")
            .select("status, rol")
            .eq("id", user.id)
            .single();

        if(!userProfile || profileError || userProfile.status !== 'ACTIV'){
            return NextResponse.json(
                {error: "Utilizatorul nu există sau este inactiv!"},
                { status: 403 }
            );
        }

        if(userProfile.rol !== 'ADMIN'){
            return NextResponse.json(
                {error: "Nu ai dreptul să editezi utilizatori!"},
                { status: 403 }
            )
        }

      
        //verifying the target user existence 


        const adminSupabase = createAdminClient();

        const {data: targetUser, error: targetUserError}= await adminSupabase
            .from("Utilizatori")
            .select()
            .eq("id", id)
            .single();

        if(!targetUser || targetUserError){
            return NextResponse.json(
                {error : "Utilizatorul de editat nu există!"},
                {status : 404}
            )
        }

        //verifying the differnce between the user doing the request and targeted user 

        const isEditingSelf = id === user.id;

        //verifying received data
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const allowedRoles = ["MEMBRU", "ADMIN"];
        const allowedStatuses = ["ACTIV", "INACTIV"];

        if(!isEditingSelf){

            if(typeof role !== "string" || !allowedRoles.includes(role)){

                return NextResponse.json(
                    {error: "Rolul utilizatorul este invalid!"},
                    {status: 400}
                );
            }

            if(typeof status !== "string" || !allowedStatuses.includes(status)){

                return NextResponse.json(
                    {error: "Statusul utilizatorul este invalid!"},
                    {status: 400}
                );
            }

        }

        if(typeof name !== "string" || name.trim().length <2){
            return NextResponse.json(
                {error: "Numele utilizatorului este invalid!"},
                {status: 400}
            );
        }

        if(typeof email !=="string" || !emailRegex.test(email.trim()))
        {
            return NextResponse.json(
            { error: "Adresa de email este invalidă!" },
            { status: 400 }
            );
        }



        //update the users's info
       
        if(!isEditingSelf){

            const {error: updateProfileError} = await adminSupabase
                .from("Utilizatori")
                .update({
                    name: name.trim(),
                    rol: role,
                    status: status

                })
                .eq("id",id);

            if (updateProfileError) {
                return NextResponse.json(
                { error: "Datele utilizatorului nu au putut fi actualizate!" },
                { status: 500 }
                );
            }


        } else {


            const {error: updateAdminProfileError} = await adminSupabase
                .from("Utilizatori")
                .update({
                    name: name.trim(),
                })
                .eq("id",id);

            if (updateAdminProfileError) {
                return NextResponse.json(
                { error: "Datele utilizatorului nu au putut fi actualizate!" },
                { status: 500 }
                );
            }

    }

        const {error: updateAuthError} = 
            await adminSupabase.auth.admin.updateUserById(
                id,
                {
                    email: email.trim()
                }
            );

        if (updateAuthError) {

            if (isEditingSelf) {
                await adminSupabase
                    .from("Utilizatori")
                    .update({
                        name: targetUser.name
                    })
                    .eq("id", id);
            } else {
                await adminSupabase
                    .from("Utilizatori")
                    .update({
                        name: targetUser.name,
                        rol: targetUser.rol,
                        status: targetUser.status
                    })
                    .eq("id", id);
                }
                
                
                return NextResponse.json(
                { error: "Email-ul utilizatorului nu a putut fi actualizat!" },
                { status: 500 }
            );
        }
        

        return NextResponse.json(
            { message: "Utilizator editat cu succes!" },
            { status: 201 }
        );

}
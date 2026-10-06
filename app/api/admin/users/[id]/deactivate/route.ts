

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";


export async function PATCH(
        _request : Request,
        {params}:{params: Promise<{id:string}> }
){
    const {id} = await params;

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
                {error: "Nu ai dreptul să dezactivezi utilizatori!"},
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
                {error : "Utilizatorul de dezactivat nu există!"},
                {status : 404}
            )
        }

        //verifying the differnce between the user doin the request and targeted user 

        if(id === user.id){
            return NextResponse.json(
                {error: "Nu îți poți dezactiva propriul cont!"},
                {status: 403}
            )
        }


       

        //update the user's status 

        const {error: updateError} = await adminSupabase
            .from("Utilizatori")
            .update({
                status: "INACTIV"
            })
            .eq("id",id);

        if(updateError){
            return NextResponse.json(
                {error: "Dezactivarea utilizatorului a esuat"},
                {status: 500}
            )
        }

        return NextResponse.json(
            { message: "Utilizator dezactivat cu succes!" },
            { status: 200 }
        );

}
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { activityIcons } from "@/config/activityIcons";


export async function PATCH(
        request : Request,
        {params}:{params: Promise<{id:string}> }
) {

    const {id} = await params;
    const body = await request.json();


    const {
        activityName,
        activityDescription,
        status,
        dailyLimit,
        icon_key 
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
            {error: "Nu ai dreptul să editezi activități!!"},
            { status: 403 }
        )
    }

    //verifying the target activity existence 

    const adminSupabase = createAdminClient();

    const {data: targetActivity, error: targetActivityError}= await adminSupabase
            .from("Activitati")
            .select()
            .eq("id", id)
            .single();

     if(!targetActivity || targetActivityError){
            return NextResponse.json(
                {error : "Activitatea de editat nu există!"},
                {status : 404}
            )
        }

    
    //verifying data received from backend 

    const allowedStatuses = ["ACTIV", "INACTIV"];
    const allowedDailyLimit = ["NELIMITAT", "1", "2", "3", "4"];

    if(typeof activityName !== "string" || activityName.trim().length <2){
        return NextResponse.json(
            {error: "Numele activității este invalid!"},
            {status: 400}
        );
    }

    if(typeof activityDescription !=="string" || activityDescription.trim().length <12)
    {
        return NextResponse.json(
        { error: "Descrierea activității este invalidă!" },
        { status: 400 }
        );
    }

    if(typeof status !== "string" || !allowedStatuses.includes(status)){

            return NextResponse.json(
            {error: "Statusul activității este invalid!"},
            {status: 400}
        );
    }

    if(typeof dailyLimit !== "string" || !allowedDailyLimit.includes(dailyLimit)){

            return NextResponse.json(
            {error: "Limita activității este invalidă!"},
            {status: 400}
        );
    }



    const allowedIconKeys = Object.keys(activityIcons);

    if(typeof icon_key !== "string" || !allowedIconKeys.includes(icon_key)){

            return NextResponse.json(
            {error: "Iconul activității este invalid!"},
            {status: 400}
        );
    }

    const parsedDailyLimit =
        dailyLimit === "NELIMITAT"
            ? null
            : Number(dailyLimit);

    //update data in activities database

     const {error: updateActivityError} = await adminSupabase
                .from("Activitati")
                .update({
                    nume : activityName.trim(),
                    descriere : activityDescription,
                    daily_limit : parsedDailyLimit,
                    status : status,
                    icon_key : icon_key

                })
                .eq("id",id);

    if (updateActivityError) {
            return NextResponse.json(
            { error: "Datele activității nu au putut fi actualizate!" },
            { status: 500 }
        );
    }

    return NextResponse.json(
        { message: "Activitatea a fost actualizată cu succes!" },
        { status: 200 }
    );





}
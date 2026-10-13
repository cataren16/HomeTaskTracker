import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { activityIcons } from "@/config/activityIcons";


export async function POST(request : Request){

    const body = await request.json();

    console.log("BODY RECEIVED:", body);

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

    const { data: currentUser, error: currentUserError } = await supabase
    .from("Utilizatori")
    .select("status, rol")
    .eq("id", user.id)
    .single();

    if (currentUserError || !currentUser || currentUser.status !== "ACTIV") {
            return NextResponse.json(
            { error: "Utilizatorul nu există sau este inactiv!" },
            { status: 403 }
        );
    }

    if (currentUser.rol !== "ADMIN") {
        return NextResponse.json(
            { error: "Nu ai dreptul să creezi utilizatori!" },
            { status: 403 }
        );
    }

    const {
        activityName,
        activityDescription,
        dailyLimit,
        status,
        icon_key,

        
    } = body;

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

    const iconOptions = Object.entries(activityIcons).map(
        ([key, value]) => ({
            id: key,
            label: value.label
        })
    );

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

    const adminSupabase = createAdminClient();

   
    const { data: createdActivity, error: createActivityError } =
    await adminSupabase
        .from("Activitati")
        .insert({
            nume: activityName.trim(),
            descriere: activityDescription.trim(),
            status: status,
            daily_limit: parsedDailyLimit,
            icon_key: icon_key
        })
        .select()
        .single();

    if (createActivityError) {
        return NextResponse.json(
            { error: "Activitatea nu a putut fi creată!" },
            { status: 500 }
        );
    }

    return NextResponse.json(
        {
            message: "Activitatea a fost creată cu succes!",
            activity: createdActivity
        },
        { status: 201 }
    );
}


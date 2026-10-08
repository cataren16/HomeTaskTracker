

import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { randomBytes } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";




export async function POST(request : Request){
    const body = await request.json();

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
        name,
        email,
        role,
        status
    } = body;

    //verificare ca campurile sunt valide 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const allowedRoles = ["MEMBRU", "ADMIN"];
    const allowedStatuses = ["ACTIV", "INACTIV"];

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

    if(typeof role !== "string" || !allowedRoles.includes(role)){

        return NextResponse.json(
            {error: "Rolul utilizatorul este invalid!"},
            {status: 400}
        );
    }

    if(typeof status !== "string" || !allowedStatuses.includes(status)){

         return NextResponse.json(
            {error: "Statusul utilizatorul   este invalid!"},
            {status: 400}
        );
    }

    const temporaryPassword = randomBytes(12).toString("base64url");

    const adminSupabase = createAdminClient();

    const { data: authData, error: authError } =
    await adminSupabase.auth.admin.createUser({
        email: email.trim(),
        password: temporaryPassword,
        email_confirm: true
    });


    if (authError || !authData.user) {
    return NextResponse.json(
        { error: authError?.message ?? "Utilizatorul nu a putut fi creat!" },
        { status: 400 }
    );
}


    const { error: profileError } = await adminSupabase
    .from("Utilizatori")
    .insert({
        id: authData.user.id,
        name: name.trim(),
        rol: role,
        status: status,
        trebuie_schimbata_parola: true
    });

    if (profileError) {
    await adminSupabase.auth.admin.deleteUser(authData.user.id);

    return NextResponse.json(
        { error: "Profilul utilizatorului nu a putut fi creat!" },
        { status: 500 }
    );
}


    return NextResponse.json(
    {
        user: {
            id: authData.user.id,
            name: name.trim(),
            email: email.trim(),
            role,
            status
        },
        temporaryPassword
    },
    { status: 201 }
);
}
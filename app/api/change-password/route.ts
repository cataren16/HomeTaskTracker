import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function PATCH(request: Request) {

    // 1. Luăm parola nouă trimisă de frontend
    const body = await request.json();
    const password = body.password;

    // 2. Validăm parola
    if (!password || typeof password !== "string") {
        return NextResponse.json(
            { error: "Parola este obligatorie!" },
            { status: 400 }
        );
    }

    if (password.length < 6) {
        return NextResponse.json(
            { error: "Parola trebuie să aibă minim 6 caractere!" },
            { status: 400 }
        );
    }


    // 3. Creăm clientul server-side al utilizatorului
    const supabase = await createClient();


    // 4. Verificăm cine este utilizatorul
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


    // 5. Verificăm profilul utilizatorului
    const {
        data: userProfile,
        error: profileError
    } = await supabase
        .from("Utilizatori")
        .select("status, trebuie_schimbata_parola")
        .eq("id", user.id)
        .single();

    if (profileError || !userProfile) {
        return NextResponse.json(
            { error: "Utilizatorul nu există!" },
            { status: 403 }
        );
    }


    // 6. Verificăm dacă utilizatorul este activ
    if (userProfile.status !== "ACTIV") {
        return NextResponse.json(
            { error: "Utilizatorul este inactiv!" },
            { status: 403 }
        );
    }


    // 7. Verificăm dacă utilizatorul chiar trebuie să își schimbe parola
    if (!userProfile.trebuie_schimbata_parola) {
        return NextResponse.json(
            { error: "Schimbarea parolei nu este necesară!" },
            { status: 403 }
        );
    }


    // 8. Schimbăm parola în Supabase Auth
    const { error: passwordError } = await supabase.auth.updateUser({
        password: password
    });

    if (passwordError) {
        return NextResponse.json(
            { error: "Parola nu a putut fi schimbată!" },
            { status: 500 }
        );
    }


    // 9. Creăm clientul administrativ
    const adminSupabase = createAdminClient();


    // 10. Backend-ul marchează schimbarea parolei ca fiind făcută
    const { error: updateProfileError } = await adminSupabase
        .from("Utilizatori")
        .update({
            trebuie_schimbata_parola: false
        })
        .eq("id", user.id);

    if (updateProfileError) {
        return NextResponse.json(
            { error: "Parola a fost schimbată, dar profilul nu a putut fi actualizat!" },
            { status: 500 }
        );
    }


    // 11. Totul a mers
    return NextResponse.json(
        { message: "Parola a fost schimbată cu succes!" },
        { status: 200 }
    );
}
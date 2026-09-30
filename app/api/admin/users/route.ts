
import { error } from "console";
import { NextResponse } from "next/server";

export async function POST(request : Request){
    const body = await request.json();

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

    return NextResponse.json({
        name,
        email,
        role,
        status
    });
}
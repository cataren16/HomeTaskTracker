"use client";

import { useState, useEffect } from "react";
import supabase from "@/lib/supabase";
export default function ChangePassword(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmedPassword, setConfirmedPassword] = useState("");

    return(
        <div>
        <div>Change Password</div>
        <form >
            <input 
                type="email" 
                placeholder="Email"
                value={email}
                readOnly
            />
             <input 
                type="password" 
                placeholder="New Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
             <input 
                type="password" 
                placeholder="Confirm Password"
                value={confirmedPassword}
                onChange={e => setConfirmedPassword(e.target.value)}
            />
            <button type="submit">Confirm Password</button>
        </form>
        </div>
    );
}
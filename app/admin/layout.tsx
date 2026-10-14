import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    const supabase = await createClient();

    // 1. Check authentication
    const {
        data: { user },
        error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect("/login");
    }

    // 2. Get profile
    const { data: userProfile, error: profileError } = await supabase
        .from("Utilizatori")
        .select("status, trebuie_schimbata_parola, rol")
        .eq("id", user.id)
        .single();

    // 3. Profile doesn't exist
    if (profileError || !userProfile) {
        redirect("/login");
    }

    // 4. Inactive user
    if (userProfile.status === "INACTIV") {
        redirect("/login");
    }

    // 5. User still has temporary password
    if (userProfile.trebuie_schimbata_parola) {
        redirect("/change-password");
    }

    // 6. Not an admin
    if (userProfile.rol !== "ADMIN") {
        redirect("/");
    }

    // 7. Everything is valid
    return children;
}
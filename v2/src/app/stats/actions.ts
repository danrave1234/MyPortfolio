"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isPassword, sessionValue, statsCookie } from "@/lib/stats";

export async function signIn(form: FormData) {
    if (!isPassword(String(form.get("password") ?? ""))) {
        // Slows down password guessing.
        await new Promise((resolve) => setTimeout(resolve, 1500));
        redirect("/stats?wrong=1");
    }
    (await cookies()).set(statsCookie, sessionValue(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 90,
    });
    redirect("/stats");
}

export async function signOut() {
    (await cookies()).delete(statsCookie);
    redirect("/stats");
}

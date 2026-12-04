"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signInWithGithub(formData: FormData) {
    const callbackUrl = formData.get("callbackUrl");

    //   fix callback later
    const result = await auth.api.signInSocial({
        body: {
            provider: "github",
            callbackURL: callbackUrl ? String(callbackUrl) : undefined,
        },
        headers: await headers(),
    })

    if (result.url) {
        redirect(result.url);
    }

}
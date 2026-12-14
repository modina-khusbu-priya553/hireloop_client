import { auth } from "../auth"
import { headers } from "next/headers";



// get user info from session using server site
export const getUserSession = async () => {
    const session = await auth.api.getSession({
    headers: await headers()
    })

    return session?.user || null;
}
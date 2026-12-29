import { redirect } from "next/navigation";
import { auth } from "../auth"
import { headers } from "next/headers";



// get user info from session using server site
export const getUserSession = async () => {
    const session = await auth.api.getSession({
    headers: await headers()
    })

    return session?.user || null;
}

// role based function for protected route

export const requireRole = async(role) =>{
    const user = await getUserSession();
    if (!user) return redirect("/signin");
    if(user?.userRole !== role){
        return redirect("/unauthorized")
    }
    return user;
}


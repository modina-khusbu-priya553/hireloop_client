const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;


// share fetch get api 

export const serverFetch = async(path) =>{
    const res = await fetch(`${baseUrl}${path}`);

    return res.json();
}



// server Mutaiton

export const serverMutation = async (path, data) =>{
    const res = await fetch(`${baseUrl}${path}`,{
        method: "POST",
        headers: { 
            "content-type": "application/json",
        },
        body: JSON.stringify(data),
    });

    // handle 401, 404, 403

    return res.json();
}
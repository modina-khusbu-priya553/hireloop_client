const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;


// share fetch get api 

export const serverFetch = async(path) =>{
    const res = await fetch(`${baseUrl}${path}`);

    const text = await res.text();

    // if no data is there then it will send null not empty
    return text ? JSON.parse(text) : null;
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
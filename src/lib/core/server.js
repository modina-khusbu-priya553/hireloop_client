const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;


// share fetch get api 

export const serverFetch = async(path) =>{
    const res = await fetch(`${baseUrl}${path}`);

    const text = await res.text();

    if (!res.ok) {
    console.error(`serverFetch ${path} failed with status ${res.status}`);
    return null;
  }

    // if no data is there then it will send null not empty
    return text ? JSON.parse(text) : null;
}



// server action Mutaiton share api, method is default to post but can be changed to patch or delete by passing the method parameter

export const serverMutation = async (path, data, method = "POST") =>{
    const res = await fetch(`${baseUrl}${path}`,{
        method: method,
        headers: { 
            "content-type": "application/json",
        },
        body: JSON.stringify(data),
    });

    // handle 401, 404, 403

    return res.json();
}
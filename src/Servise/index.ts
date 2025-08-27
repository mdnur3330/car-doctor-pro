import { LData, SData } from "@/Type/type";

export const postSignInData = async (data:LData)=>{
    const res = await fetch(`${process.env.BACK_END_URL}/auth/login`,{
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body:JSON.stringify(data),
        cache: "no-store"
    })

    const loginInfo = await res.json()
    return loginInfo;
}


export const postSignUpData = async (data:SData)=>{
    const res = await fetch(`${process.env.BACK_END_URL}/auth/signup`,{
        method: "POST",
        headers: {
            "content-type":"application/json"
        },
        body: JSON.stringify(data),
        cache: "no-store"
    })
    const SignUpInfo = await res.json()
    return SignUpInfo
}

export const getAllServises = async ()=>{
    const res = await fetch(`${process.env.BACK_END_URL}/services`,{
        cache: "no-cache" 
    })
    const services = await res.json()
   
    return services;
}



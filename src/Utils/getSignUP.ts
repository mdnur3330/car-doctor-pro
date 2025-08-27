/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import { postSignInData, postSignUpData } from "@/Servise";
import { LData, SData } from "@/Type/type";

export const getSignIn = async (signInData:LData)=>{
        try{
          const res = await postSignInData(signInData)
          return{success: true, data: res}
        }catch(error: any){
          return {success: false, error: error.message || "Signip failed" }
        }
    }


export const getSignUp = async (signUpData:SData)=>{
        try{
          const res = await postSignUpData(signUpData)
          return{success: true, data: res}
        }catch(error:any){
          return {success: false, error: error.message || "Signup failed" }
        }
    }
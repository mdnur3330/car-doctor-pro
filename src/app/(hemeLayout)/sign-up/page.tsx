/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { FcGoogle } from "react-icons/fc";  
import { FaGithub } from "react-icons/fa";   
import { signIn } from "next-auth/react";

import { SData } from "@/Type/type";
import { getSignUp } from "@/Utils/getSignUP";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";


export default  function SignUp() {
  const router = useRouter()
    const handelSignUp = async (formData : FormData)=>{
      const signUpData: SData = {
          name: formData.get("name") as string,
          email: formData.get("email") as string,
          password: formData.get("password") as string
      }
      console.log(signUpData);
      try{
       const res = await getSignUp(signUpData)
       if(res.success){
        Swal.fire("Success!", "Sign Up successful!", "success");
        router.push("/")
       }
      }catch(error:any){
         Swal.fire("Oops!", error.message, "error");
      }
    }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <form action={handelSignUp} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <div className="my-4 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-2 text-gray-500 text-sm">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Social Login */}
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition cursor-pointer" onClick={()=>signIn("google",{
            callbackUrl: "/"
          })}>
            <FcGoogle className="w-5 h-5" />
            Continue with Google
          </button>

          <button className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition cursor-pointer" onClick={()=>signIn("github",{
            callbackUrl: "/"
          })}>
            <FaGithub className="w-5 h-5" />
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}


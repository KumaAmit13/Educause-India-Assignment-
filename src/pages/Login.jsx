import React, { useRef, useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const navigate=useNavigate();
    const errorMSG=useRef();
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const btnClick=()=>{
        if(!email || !password){
            console.log("email not found",)
            errorMSG.current.innerHTML="Email and Password Is required"

        }
        else{
            console.log(email)
          navigate("/account")

        }
    }
    return (
        <>
            <div className='w-[90%] pt-8 flex  flex-col gap-1 justify-top mx-auto text-left'>
                <h1 className='font-sans font-bold text-2xl'>Signin to your <br /> PopX account</h1>
                <p className='font-sans   text-gray-500 mb-5 mt-2'>lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit</p>
                <Input placeholder='Enter email address' type='email' label={"Email Address"} id={"input1"} onChange={(e)=>setEmail(e.target.value)}/>
                <Input placeholder='Enter password' label={"Password"} id={"password"} onChange={(e)=>setPassword(e.target.value)}/>
                <Button children={"Login"} bgColor='bg-gray-300' textColor='text-[#FFFFFF]'  handleclick={btnClick}/>
                <p ref={errorMSG} className='text-red-600 text-center'></p>
            </div>
        </>
    )
}

export default Login

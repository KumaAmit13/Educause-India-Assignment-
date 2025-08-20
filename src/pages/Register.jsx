import React from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/account');

    }
    return (
        <>
            <form onSubmit={handleSubmit} action={"/account"} className='w-[90%] pt-8 flex  flex-col gap-7 justify-top mx-auto text-left'>
                <h1 className='font-sans font-bold text-2xl mb-1'>Create your <br /> PopX account</h1>
                <Input placeholder='Enter Full Name' label={"Full Name"} id={"name"} margin={0} superScript='*' required />
                <Input placeholder='Enter Phone umber' label={"Phone number"} id={"phone"} margin={0} superScript='*' required pattern="\d{10}" title="Please enter a 10-digit phone number" />
                <Input placeholder='Enter Email' type='email' label={"Email address"} id={"eamil"} margin={0} superScript='*' required />
                <Input placeholder='Enter password' label={"Password"} id={"password"} margin={0} superScript='*' required />
                <Input placeholder='Enter Company name' label={"Company name"} id={"company"} margin={0} />

                <div>
                    <p className='text-sm mb-2'>Are you an Agency?<sup className='text-[#DD4A3D]'>*</sup></p>
                    <div className='flex  gap-3'>
                        <input type='radio' className='w-5 h-5 accent-purple-600' name='agency' required />
                        <span className="text-gray-900">Yes</span>
                        <input type='radio' className='w-5 h-5 accent-purple-600' name='agency' />
                        <span className="text-gray-900">No</span>
                    </div>
                </div>
                <div className=' h-screen flex pb-5 flex-col justify-end'>
                    <Button children="Create Account" bgColor='bg-purple-600' textColor='text-white' type='submit' />
                </div>
            </form>
        </>
    )
}

export default Register

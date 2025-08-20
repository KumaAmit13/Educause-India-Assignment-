import React from 'react'
import Button from '../components/Button'
import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className='w-[90%]  flex  flex-col gap-1 justify-end mx-auto text-left'>
                <h1 className=' font-medium text-[#1D2226]  text-2xl'>Welcome to PopX</h1>
                <p className=' text-gray-500 mb-5 mt-2'>lorem ipsum dolor sit amet, <br />consectetur adipiscing elit</p>
                <Link to={"/register"}>
                    <Button children={"Create Accout"} margin='mb-2' />
                </Link>

                <Link to={"/login"}>
                    <Button children={"Already Registered?Login"} bgColor='bg-[#6C25FF4B]' textColor='text-[#1D2226]' margin="mb-4" />
                </Link>

                <div></div>
            </div>
        </>
    )
}

export default Home

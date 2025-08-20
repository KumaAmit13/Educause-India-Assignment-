import React from 'react'

function Settings() {
    return (
        <>
            <div className='w-full'>

                <div className=' h-min w-full text-left '>
                    <header className=' bg-white h-16 flex items-center pl-5'>
                        <h1 className=''>Account Settings</h1>
                    </header>
                </div>

                <div className='w-[90%] pt-8 flex  flex-col gap-7 justify-top mx-auto text-left'>
                    <section className='flex flex-col gap-7'>
                        <div className='flex gap-5'>
                            <div className='border rounded-full h-18 w-18 flex justify-end items-end bg-[url("/src/assets/Ellipse114.png")] bg-cover'>
                                <div className='w-1/4 h-1/4 border rounded-full bg-[url("/src/assets/Group1585.png")] bg-cover'>
                                </div>
                            </div>
                            <div>
                                <h2>Marry Doe</h2>
                                <p className='capitalize font-light'>Marry@Gmail.Com</p>
                            </div>
                        </div>
                        <div className='h-min '>
                            <p className='font-normal capitalize'>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
                                Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
                                Magna Aliquyam Erat, Sed Diam</p>
                        </div>
                    </section>
                </div>
                <div className='pb-8 border-b-2  border-dashed borde'></div>
            </div>


        </>
    )
}

export default Settings

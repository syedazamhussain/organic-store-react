import React from 'react'
import { Footer, NavBAr } from './Home'
import { Stats } from './Stats'
import { useState, useEffect } from 'react'

export const About = () => {

    const farmImg = ["farming03.jpg", "farming04.jpg", "image-02.jpg", "image-01.jpg"];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === farmImg.length - 1 ? 0 : prevIndex + 1
            );
        }, 2000);

        return () => clearInterval(interval);

    }, []);


    return (
        <>
            <NavBAr />

            <div>

                <div className='flex py-18 justify-center items-center w-full bg-[#f8f6f3] relative mb-30'>
                    <h1 className='text-[52px] '>About Us</h1>
                </div>

                <div>
                    <div className='flex justify-center  absolute top-80 w-full'>
                        <img className='w-[150px]' src="basil-leaf.png" alt="leaf" />
                    </div>

                    <div className='flex justify-center items-cen w-full gap-10'>
                        <div className='w-1/2 pl-40 pr-10 '>

                            <h1 className='text-[34px]'>We are Your Favourite Store.</h1>
                            <p className=''>Tuas quisquam quo gravida proident harum, aptent ligula anim consequuntur, ultrices mauris, nunc voluptates lobortis, varius, potenti placeat! Fuga omnis. Cubilia congue. Recusandae. Vero penatibus quasi! Nostra tenetur dignissimos ultrices natus distinctio ultrices consequuntur numqu.
                                Officiis fuga harum porro et? Similique rhoncus atque! Netus blanditiis provident nunc posuere. Rem sequi, commodo, lorem tellus elit, hic sem tenetur anim amet quas, malesuada proident platea corrupti expedita.</p>

                        </div>

                        <div className='w-1/2 pr-40 '><img className='w-full' src="banner-01.jpg" alt="UA" /></div>

                    </div>

                    <Stats />


                    <div className='flex w-full justify-center items-center px-20 relative mb-60  h-180'>


                        <div className=' flex  justify-center  w-1/2  '>

                            <div className=' top-0 z-10 mb-40 absolute '>
                                <img className='rounded-md' src={farmImg[currentIndex]} alt="NA" />
                            </div>


                            <div className='bg-[#f8f6f3] w-130 rounded-md  flex flex-col justify-center items-center gap-5 absolute pt-120 mb-50 top-20 z-0 pb-10' >
                                <p>⭐⭐⭐⭐⭐</p>
                                <p className='text-center'>  Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>

                                <div className='flex justify-center items-center gap-4'>

                                    <img src="client02-free-img.png" alt="" />
                                    <span>Mila Kunit</span>

                                </div>

                            </div>

                        </div>


                        <div className='w-1/2  pl-18 pr-21' >

                            <div className='flex  items-center mb-7 gap-5'>

                                <div className='w-[120px]'>
                                    <img className='w-full' src="organic-badge-freeimg.png" alt="LOGO" />
                                </div>

                                <div>
                                    <h1 className='text-[24px]'>Certified Products</h1>
                                    <p>Click edit button to change this text. Lorem ipsum dolor sit amet</p>
                                </div>

                            </div>

                            <div>

                                <h1 className='text-[34px]'>We Deal With Various Quality Organic Products!</h1>

                                <div className='my-8'>
                                    <img src="logo-leaf-new.png" alt="" />
                                </div>

                                <div className='flex  gap-40 '>

                                    <div className='flex flex-col gap-2'>

                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Dry Fruits</span></div>
                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Fresh Vegetables</span></div>
                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Dried Vegetables</span></div>

                                    </div>

                                    <div className='flex flex-col gap-2'>

                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Milk Products</span></div>
                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Organic Honey</span></div>
                                        <div className='flex gap-2'><img className='' src="icons8-done-24.png" alt="logo" /><span>Organic Tea</span></div>

                                    </div>
                                </div>

                                <div className='flex gap-2 bg-[#6a9739] text-white w-52 rounded-lg pl-6 pt-2 pb-2 cursor-pointer font-semibold mt-10'>
                                    <img className='cursor-pointer pl-1 ' src="/icons8-cart-29.png" alt="na" />
                                    <button className='cursor-pointer text-[14px]' >START SHOPPING</button>
                                </div>

                            </div>


                        </div>



                    </div>

                </div>



            </div>


            <Footer />
        </>
    )
}

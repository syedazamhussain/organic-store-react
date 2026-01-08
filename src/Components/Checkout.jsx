import React from 'react'
import { Footer, NavBAr } from './Home'
import { useState } from 'react';

export const Checkout = () => {


    const [paymentMethod, setPaymentMethod] = useState("")


    return (

        <>
            <NavBAr />

            <div className='flex justify-center gap-2 px-40 mt-8 mb-12'>

                <div className='w-full '>

                    <div>

                        <div>
                            <h2 className='text-[20px] font-semibold'>Contact</h2>
                            <input className='border-2 border-[#e5e7eb] w-full py-2 px-1 my-5' placeholder='Email Address' type="email" />

                        </div>

                        <div className='flex flex-col gap-3'>

                            <h2 className='text-[20px] font-semibold'>Billing Details</h2>

                            <div className='flex gap-4'>

                                <span>
                                    <input className='border-2 border-[#e5e7eb] py-2   px-1' placeholder='First name *' type="text" />

                                </span>

                                <span>
                                    <input className='border-2 py-2 px-1 border-[#e5e7eb] ' placeholder='Last name *' type="text" />
                                </span>

                            </div>


                            <input type="" className='border-[#e5e7eb] border-2 py-2 px-1' placeholder='Country/REgion' />

                            <input className='border-2 border-[#e5e7eb] py-2 px-1' placeholder='House number street name *' type="text" />

                            <input className='border-2  border-[#e5e7eb] py-2 px-1' placeholder='Apartment, suite, unit, etc. (optional)' type="text" />

                            <div className='flex gap-3'>
                                <span>
                                    <input className=' border-[#e5e7eb] border-2 py-2 px-1' placeholder='Town / City *' type="text" />
                                </span>
                                <span>
                                    <input className='border-[#e5e7eb]  border-2 py-2 px-1' placeholder='State *' type="texr" />
                                </span>

                                <span>
                                    <input className='border-2 border-[#e5e7eb] py-2 px-1' placeholder='Postalcode / ZIP *' type="text" />
                                </span>

                            </div>

                            <input className='border-2 border-[#e5e7eb] py-2 px-1 ' placeholder='Phone * ' type="text" />

                            <div>

                                <h2 className='text-[20px] font-semibold'>Payment</h2>


                                <div className="border-2 border-[#e5e7eb] p-4 flex flex-col gap-4">

                                    {/* CHECK PAYMENT */}
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="radio" name="payment" className="mt-1  accent-green-700"
                                            onChange={() => {
                                                setPaymentMethod("check")
                                            }}
                                        />

                                        <div>
                                            <p className="font-medium">Check Payments</p>

                                            {paymentMethod === "check" && (
                                                <p className="mt-2 text-sm text-gray-600">
                                                    Please send a check to Store Name, Store Street, Store Town,
                                                    Store State / County, Store Postcode.
                                                </p>
                                            )}
                                        </div>
                                    </label>

                                    {/* CASH ON DELIVERY */}
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input type="radio" name="payment" className="mt-1 accent-green-700 " onChange={() => {

                                            setPaymentMethod("cod")

                                        }}
                                        />

                                        <div>
                                            <p className="font-medium">Cash on delivery</p>

                                            {paymentMethod === "cod" && (
                                                <p className="mt-2 text-sm text-gray-600">
                                                    Pay with cash upon delivery.
                                                </p>
                                            )}
                                        </div>
                                    </label>

                                </div>


                            </div>

                        </div>

                    </div>

                    <div className='my-5'>
                        <div className='flex gap-2 bg-[#8bc34a] text-white w-46 rounded-lg pl-6  py-2 cursor-pointer hover:bg-[#6a9739]'>
                            <img className='cursor-pointer  ' src="/icons8-lock-24.png" alt="na" />
                            <button className='cursor-pointer text-[18px] font-semibold' >Place Order</button>
                        </div>
                    </div>

                </div>





            </div>





            <Footer />
        </>
    )
}

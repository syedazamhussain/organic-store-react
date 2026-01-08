import React from 'react';
import { Link } from 'react-router-dom';

export const Cart = ({ products, onIncrease, onDecrease, onRemove }) => {

    const total = products.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className='w-full h-full flex flex-col'>
            <div className='w-full shadow-[0_4px_6px_rgba(0,0,0,0.5)] h-12 flex flex-col items-center justify-center bg-[#f0f9ff]'>
                <p>Free Delivery for New Customers</p>
            </div>

            <div className='bg-green-700 h-0.5 w-full'></div>

            <div className='flex gap-7 items-center ml-5 w-full h-15'>
                <img src="/icons8-right-32.png" alt="arrow" />
                <span className='text-[22px]'>Review Your Cart</span>
            </div>

            <div className='bg-[#e5e7eb] h-0.5'></div>

            <div className='flex-1 overflow-y-auto mx-5 scrollbar-hide'>
                {products.map((item) => (
                    <div key={item.id} className='flex items-center justify-between mt-8 w-full'>
                        <div className='flex gap-4'>
                            <div className='w-[75px]'>
                                <img className='w-full rounded-md' src={item.image} alt={item.name} />
                            </div>

                            <div>
                                <p className='text-[#6a9739]'>{item.name}</p>
                                <p>${item.price}</p>

                                <button
                                    className='underline cursor-pointer text-[#6a9739] text-[12px]'
                                    onClick={() => onRemove(item.id)}
                                >
                                    REMOVE
                                </button>
                            </div>
                        </div>

                        <div className='flex flex-col'>
                            <button
                                className='w-10 border-2 cursor-pointer border-gray-300'
                                onClick={() => onIncrease(item.id)}
                            >
                                +
                            </button>

                            <input
                                className='w-10 border-2 border-t-0 border-b-0 border-gray-300 text-center'
                                type="text"
                                value={item.quantity}
                                readOnly
                            />

                            <button
                                className='w-10 border-2 cursor-pointer border-gray-300'
                                onClick={() => onDecrease(item.id)}
                            >
                                -
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className='shadow-[0_-4px_6px_rgba(0,0,0,0.1)] w-full'>
                <div className='bg-[#e5e7eb] h-px'></div>

                <div className='flex justify-between px-5 py-1.5 font-semibold'>
                    <p>Total</p>
                    <p>${total.toFixed(2)}</p>
                </div>

                <div className='bg-[#e5e7eb] h-0.5'></div>

                <Link to={"/checkout"}>
                    <div className='flex items-center justify-center mt-8 cursor-pointer gap-2 ml-6 mb-5 rounded-md bg-[#6A9739] text-white w-[400px] h-12 z-50'>
                        <button className='cursor-pointer'>Proceed to Checkout</button>
                        <span>
                            <img src="/icons8-right-24.png" alt="arrow" />
                        </span>
                    </div>
                </Link>
            </div>
        </div>
    );
};

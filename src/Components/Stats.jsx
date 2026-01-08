import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export const Stats = () => {
    const { ref, inView } = useInView({ triggerOnce: true });

    return (
        <>
        
            <div ref={ref} className="flex justify-around items-center p-6 my-20 bg-black text-white">

                <div className='text-[20px] w-50 font-bold'>Numbers Speak For Themselves!</div>


                <div className="text-center">
                    <p className="text-[46px] font-bold">
                        {inView && <CountUp start={4960} end={5000} duration={3} />}+
                    </p>
                    <p className="text-[19px]">Curated Products</p>
                </div>

                <div className="text-center">
                    <p className="text-[46px] font-bold">
                        {inView && <CountUp start={760} end={800} duration={3} />}+
                    </p>
                    <p className="text-[19px]">Curated Products</p>
                </div>

                <div className="text-center">
                    <p className="text-[46px] font-bold">
                        {inView && <CountUp start={0} end={40} duration={3} />}+
                    </p>
                    <p className="text-[19px]">Product Categories</p>
                </div>

            </div>

        </>
    );
};


<div className='grid grid-cols-4 bg-black text-white my-30  items-center h-35 pl-40'>


    <div><p className='text-[46px]'>5,000+</p> <p className='text-[19px]'>Curated Products</p></div>

    <div><p className='text-[46px]'>800+</p> <p className='text-[19px]'>Curated Products</p></div>

    <div><p className='text-[46px]'>40+</p> <p className='text-[19px]'>Product Categories </p></div>

</div>
import { Link } from "react-router-dom"
import { products } from "./products"

export function Home({ tValue }) {
    return (
        <>

            <NavBAr tValue={tValue} />
            <Component_A />
            <Component_B />
            <Component_C />
            <Component_D />
            <Component_E />
            <Component_F />
            <Component_G />
            <Footer />

        </>
    )
}


export function NavBAr({ tValue }) {

    return (

        <>
            <div className='flex justify-center items-center gap-14 h-30 bg-white-900 shadow-[0_6px_14px_rgba(0,0,0,0.1)]'>

                <Link to="/home" className=" mr-50">
                    <div className=' '>
                        <img className='h-18' src="/organic-store-logo5.svg" alt="img" />
                    </div>
                </Link>


                <Link to="/home" className='text-gray-800 hover:text-[#6a9739] cursor-pointer'  >Home</Link>


                <Link to="/everything" className='text-gray-800 hover:text-[#6a9739] cursor-pointer' >Everything</Link>


                <Link to="/about" className='text-gray-800 hover:text-[#6a9739] cursor-pointer' >About</Link>

                <Link to="/contact" className='text-gray-800 hover:text-[#6a9739] cursor-pointer'  >Contact</Link>


                <div className='flex   gap-2 justify-center items-center   ml-40 text-[#6a9739]'>

                    <Link to="/checkout" onClick={() => { }} className='text-[#6a9739] cursor-pointer'>Total {tValue}</Link>

                    <img onClick={() => { }} className='h-5  cursor-pointer' src="/icons8-shopping-cart-30.png" alt="" />

                    <img onClick={() => { }} className='h-5 cursor-pointer' src="/icons8-user-30.png " alt="user icon" />

                </div>

            </div>
        </>
    )
}

export function Component_A() {
    return (
        <>
            <div className="flex justify-center  items-center gap-20   h-screen bg-[url('leaves-free-img.png')] bg-no-repeat bg-right bg-size-[400px_350px]"
            >
                <div className=''>
                    <img className='w-[600px] h-[500px]' src="organic-products-hero-400x343.png" alt="" />
                </div>
                <div className=' flex flex-col gap-7 '>
                    <div><img src="logo-leaf-new.png" alt="" /></div>
                    <p className='text-[20px]'>Best Quality Products </p>
                    <h2 className='text-[50px] w-100'> Join The Organic Movement!</h2>
                    <p className='text-[16px] w-130'> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                    <Link to="/everything">
                        <div className='flex gap-2 bg-[#6a9739] text-white w-42 rounded-lg pl-6 pt-2 pb-2 cursor-pointer'>
                            <img className='cursor-pointer pl-1 ' src="/icons8-cart-29.png" alt="na" />
                            <button className='cursor-pointer text-[14px]' >SHOP NOW</button>
                        </div>
                    </Link>

                </div>


            </div >
        </>
    )
}

export function Component_B() {
    return (
        <>
            <div className=' h-[207px] flex justify-center items-center gap-5  border-2 bg-black'>
                <div className='flex justify-center items-center gap-4  bg-[#333333] text-white w-[285px] h-[122px] rounded-md'>
                    <div>
                        <img src="icons8-truck-50.png" alt="" />
                    </div>
                    <div>
                        <p className='text-[20px]'>Free Shipping</p>
                        <p className='text-[16px]'>Above $5 Only</p>
                    </div>
                </div>

                <div className='flex justify-center items-center gap-4  bg-[#333333] text-white w-[285px] h-[122px] rounded-md'>
                    <div>
                        <img className='w-[50px] h-[50px]' src="icons8-contacts-64.png" alt="" />
                    </div>
                    <div>
                        <p className='text-[20px]'>Free Shipping</p>
                        <p className='text-[16px]'>Above $5 Only</p>
                    </div>
                </div>
                <div className='flex justify-center items-center gap-4  bg-[#333333] text-white w-[285px] h-[122px] rounded-md'>
                    <div>
                        <img className='w-[50px] h-[50px]' src="icons8-dollar-60.png" alt="" />
                    </div>
                    <div>
                        <p className='text-[20px]'>Free Shipping</p>
                        <p className='text-[16px]'>Above $5 Only</p>
                    </div>
                </div>
                <div className='flex justify-center items-center gap-4  bg-[#333333] text-white w-[285px] h-[122px] rounded-md'>
                    <div>
                        <img className='w-[50px] h-[50px]' src="icons8-return-64.png" alt="" />
                    </div>
                    <div>
                        <p className='text-[20px]'>Free Shipping</p>
                        <p className='text-[16px]'>Above $5 Only</p>
                    </div>
                </div>

            </div>

        </>
    )
}

export function Component_C() {
    return (
        <>
            <div className='flex justify-center items-center flex-col gap-8 m-30 '>
                <h1 className='text-[34px] font-semibold' >Best Selling Products</h1>
                <img src="logo-leaf-new.png" alt="" />
                <div className="flex justify-center gap-5 
        
        ">
                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[0].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/1`} className='text-[16px] font-bold cursor-pointer'> {products[0].name} </Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[0].price}</p>
                    </div>

                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[6].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/7`} className='text-[16px] font-bold cursor-pointer' >{products[6].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[6].price}</p>
                    </div>

                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[7].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/8`} className='text-[16px] font-bold cursor-pointer' >   {products[7].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[7].price}</p>
                    </div>

                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[8].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/9`} className='text-[16px] font-bold cursor-pointer' >  {products[8].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[8].price}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export function Component_D() {
    return (
        <>
            <img className='absolute left-170  top-468 w-[162px] z-10' src="basil-leaf.png" alt="LEAF" />

            <div className='p-10 flex justify-center items-center gap-7 h-[600px] bg-gray-200 relative mt-50'>

                <div className="bg-white  p-8 rounded-xl   w-[370px] h-[365px]  relative">

                    <h1 className='text-[24px] font-semibold relative z-50 mb-5'>Farm Fresh Fruits</h1>
                    <p className='text-[16px] z-50 relative'> Ut sollicitudin quam vel purus tempus, vel eleifend felis varius.

                    </p>
                    <div className=' flex items-center justify-center mt-8 gap-2 rounded-xs bg-[#6A9739] text-white w-40 h-12 z-50 relative'>
                        <Link to="/everything"> <button className='cursor-pointer'>SHOP NOW </button>
                        </Link>
                        <span > <img src="icons8-right-arrow-26.png" alt="arrow" />
                        </span>
                    </div>

                    <img className='w-[260px] bg-red-900 absolute top-5 left-26' src="product11-free-img.jpg" alt="img" />

                </div>

                <div className="bg-white  p-8 rounded-xl   w-[370px] h-[365px]  relative">

                    <h1 className='text-[24px] font-semibold relative z-50 mb-5'>Fresh Vegetables</h1>
                    <p className='text-[16px] z-50 relative'> Ut sollicitudin quam vel purus tempus, vel eleifend felis varius.

                    </p>
                    <div className=' flex items-center justify-center mt-8 gap-2 rounded-xs bg-[#6A9739] text-white w-40 h-12 z-50 relative'>
                        <Link to="/everything"> <button className='cursor-pointer'>SHOP NOW </button>
                        </Link>
                        <span > <img src="icons8-right-24.png" alt="arrow" />
                        </span>
                    </div>

                    <img className='w-[260px] bg-red-900 absolute top-5 left-26' src="product13-free-img.jpg" alt="img" />

                </div>
                <div className="bg-white  p-8 rounded-xl   w-[370px] h-[365px]  relative">

                    <h1 className='text-[24px] font-semibold relative z-50 mb-5'>Organic Legume</h1>
                    <p className='text-[16px] z-50 relative'> Ut sollicitudin quam vel purus tempus, vel eleifend felis varius.

                    </p>
                    <div className=' flex items-center justify-center mt-8 gap-2 rounded-xs bg-[#6A9739] text-white w-40 h-12 z-50 relative'>
                        <Link to="/everything"> <button className='cursor-pointer'>SHOP NOW </button>
                        </Link>
                        <span > <img src="icons8-right-arrow-26.png" alt="arrow" />
                        </span>
                    </div>

                    <img className='w-[260px] bg-red-900 absolute top-5 left-26' src="product17-free-img.jpg" alt="img" />

                </div>
            </div>
        </>
    )
}

export function Component_E() {
    return (
        <>
            <div className='flex justify-center items-center gap-100 h-33 text-white text-[34px] bg-black '>
                <h1 className='font-semibold'>Get 25% Off On Your First Purchase!</h1>
                <div className='flex gap-2 bg-[#6a9739] text-white w-42 rounded-lg pl-6 pt-2 pb-2 cursor-pointer'>
                    <img className='cursor-pointer pl-1 ' src="/icons8-cart-29.png" alt="na" />
                    <button className='cursor-pointer text-[14px]' >SHOP NOW</button>
                </div>
            </div>
            <div className="flex justify-center  mx-auto items-center -mt-6 w-5 ">
                <img className='w-full text-center' src="icons8-sort-down-60.png" alt="na" />
            </div>

            <div className='bg-[#f8f6f3] flex justify-center items-center  h-20 -mt-3'>
                <h2 className='text-[24px] font-semibold'>Try It For Free. No Registration Needed.</h2>
            </div>

        </>
    )
}

export function Component_F() {
    return (
        <>
            <div className='flex justify-center items-center flex-col gap-8 m-30 '>
                <h1 className='text-[34px] font-semibold' >Trending Products</h1>
                <img src="logo-leaf-new.png" alt="" />
                <div className="flex justify-center gap-5 
        
        ">

                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[11].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/12`} className='text-[16px] font-bold cursor-pointer' >{products[11].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[11].price}</p>
                    </div>


                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[3].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/4`} className='text-[16px] font-bold cursor-pointer' >{products[3].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[3].price}</p>
                    </div>


                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[2].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/3`} className='text-[16px] font-bold cursor-pointer' >{products[2].name}</Link>
                        <p>⭐⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[2].price}</p>
                    </div>

                    <div className='flex flex-col items-center' ><img className='w-[285px] h-[285px]' src={products[1].image} alt="UA" />
                        <p className='text-[14px]'>Groceries</p>
                        <Link to={`/product/2`} className='text-[16px] font-bold cursor-pointer' >{products[1].name}</Link>
                        <p>⭐⭐⭐⭐</p>
                        <p className='text-[15px] font-bold' >${products[1].price}</p>
                    </div>

                </div>
            </div>

            {/*<div className="flex justify-center relative "><img src="basil-leaf.png" alt="UA" /></div>
      <div className="absolute  bg-red-400 w-[1200px]">HELLO
        fff </div>
*/}


        </>
    )
}

export function Component_G() {
    return (
        <>

            <div className='p-[0_130px]'>
                <div className='flex justify-center items-center flex-col gap-8 m-30 '>
                    <h1 className='text-[34px] font-semibold' >Customers Reviews</h1>
                    <img src="logo-leaf-new.png" alt="" />

                </div>

                <div className='flex justify-center items-end gap-6'>
                    <div className='flex flex-col  rounded-xl gap-6  p-6 w-[358px] shadow-[0_0_15px_3px_rgba(0,0,0,0.2)]'>
                        <div className='flex flex-col justify-center items-center  '>
                            <p>⭐⭐⭐⭐⭐</p>
                            <p className='mt-5'>
                                Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                            </p>
                        </div>
                        <div className='flex justify-center items-center gap-4'>
                            <div  >
                                <img src="client02-free-img.png" alt="profile image" />
                            </div>
                            <span> Mila Kunis</span>

                        </div>
                    </div>
                    <div className="relative flex flex-col items-center gap-22 p-10 rounded-xl
     bg-[url('sydney-rae-668606-unsplash.jpg')]
     w-[376px] h-[431px] bg-cover bg-center
     bg-black/40 bg-blend-multiply shadow-[0_0_15px_3px_rgba(0,0,0,0.2)]">

                        <div className=' text-center text-white'>
                            <h2 className='text-[34px] font-semibold'>Deal Of The Day 15% Off On All Vegetables!
                            </h2>
                            <p>I am text block. Click edit button to change this tex em ips.</p>
                        </div>

                        <Link to="/everything">

                            <div className=' flex items-center justify-center gap-2 rounded-xs bg-[#6A9739] text-white w-[166px] h-12'>
                                <button className='cursor-pointer'>SHOP NOW </button>
                                <span > <img src="icons8-right-arrow-26.png" alt="arrow" />
                                </span>
                            </div>

                        </Link>


                    </div>
                    <div className='flex flex-col gap-6  p-6 w-[358px] rounded-xl shadow-[0_0_15px_3px_rgba(0,0,0,0.2)]'>
                        <div className='flex flex-col justify-center items-center'>
                            <p>⭐⭐⭐⭐⭐</p>
                            <p className='mt-5'>
                                Click edit button to change this text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                            </p>
                        </div>

                        <div className='flex justify-center items-center gap-4'>
                            <div>
                                <img src="client01-free-img.png" alt="profile image" />
                            </div>
                            <span> Mike Sendler</span>

                        </div>
                    </div>

                </div>

                <div className='flex justify-around  items-center mt-30 pb-20'>
                    <h2 className='text-[20px]'>Featured Brands:</h2>
                    <div><img src="logoipsum-215.svg" alt="na" /></div>
                    <div><img src="logoipsum-215.svg" alt="na" /></div>
                    <div><img src="logoipsum-215.svg" alt="na" /></div>
                    <div><img src="logoipsum-215.svg" alt="na" /></div>
                    <div><img src="logoipsum-215.svg" alt="na" /></div>

                </div>

            </div >

        </>
    )
}

export function Footer() {
    return (
        <>
            <div className='bg-black '>
                <div className='flex gap-4 justify-around  h-80 pt-15 pr-30 pl-17 '>
                    <div className='flex flex-col gap-6 text-white w-[180px]'>
                        <div>
                            <img src="/organic-store-white-logo.png" alt="na" />
                        </div>
                        <p>
                            Maecenas mi justo, interdum at consectetur vel, tristique et arcu.
                        </p>
                    </div>

                    <div className='flex flex-col gap-4'>
                        <h1 className='text-white text-[22px] font-semibold'>Website</h1>

                        <div className='text-[#FFFFFFA8]'>
                            <p>About</p>
                            <p>Everything</p>
                            <p>Groceries</p>
                            <p>Juice</p>
                            <p>Contact</p>
                        </div>
                    </div>

                    <div className='flex flex-col gap-4'>
                        <h1 className='text-white text-[22px] font-semibold'>Quick Links</h1>
                        <div className='text-[#FFFFFFA8]'>
                            <p>Know More About Us</p>
                            <p>Visit Store</p>
                            <p>Let's Connect</p>
                            <p>Locate Stores</p>
                        </div>
                    </div>

                    <div className='flex flex-col gap-4'>
                        <h1 className='text-white text-[22px] font-semibold '>Site Links</h1>
                        <div className='text-[#FFFFFFA8]'>
                            <p>Privacy Policy</p>
                            <p>Shipping Details</p>
                            <p>Offers Coupons</p>
                            <p>Terms & Conditions </p>
                        </div>
                    </div>

                </div>
                <div className='bg-[#ffffff48] h-0.5'></div>
                <div className=' flex justify-between items-center h-23'>
                    <p className='text-[#f8f6f3] font-semibold pl-39'>Copyright © 2025 | Organic Store</p>
                    <div className=' flex  gap-8 mr-35'>

                        <span className=''><img className='h-7' src="/icons8-facebook-30.png" alt="facebook Icon" /></span>
                        <span><img className='h-7' src="/icons8-twitter-bird-30.png" alt="twitter icon" /></span>
                        <span><img className='h-7' src="/icons8-instagram-32.png" alt="instagram Icon" /></span>

                    </div>

                </div>
            </div>


        </>
    )

}
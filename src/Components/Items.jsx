import { Footer, NavBAr } from "./Home"
import { useParams } from "react-router-dom";
import { products } from "./products"
import { Link } from "react-router-dom";
import { Cart } from "./Cart";

import { useState, useEffect } from "react";

export function Items() {

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    });



    const addToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [
                    ...prevItems,
                    {
                        id: product.id,
                        name: product.name,
                        price: parseFloat(String(product.price).replace(/[^0-9.]/g, "")),
                        image: product.image,
                        quantity: 1
                    }
                ];
            }
        });

        setOpenCart(true);
    };

    // URL se id nikalre (useParams)
    const { id } = useParams();


    const product = products.find(p => p.id === Number(id));






    const [openCart, setOpenCart] = useState(false);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        if (openCart) {
            document.body.style.overflow = "hidden";   // scroll disable
        } else {
            document.body.style.overflow = "auto";     // scroll enable
        }
    }, [openCart]);


    // Agar product nahi milegaa
    if (!product) {
        return <h1>Sorry! Product not found </h1>;
    }

    return (
        <>

            <NavBAr />

            <div className="bg-[#f8f6f3] pb-30 ">
                <div className="flex justify-center gap-20 pt-20 mb-20 ">
                    <div>< img className="w-150  " src={product.image} alt="Na" /></div>
                    <div>
                        <div className=" flex flex-col gap-2 w-[550px]">

                            <span className="text-[#777777]">

                                <Link to={"/home"} className="cursor-pointer" >Home/  </Link>

                                {product.name}

                            </span>

                            <h1 className="text-[30px] font-semibold">  {product.name}</h1>

                            <span>

                                <span className="text-[24px] font-semibold">${product.price}</span>

                                <span className="text-[16px]">+Free Shipping</span>

                            </span>

                            <p className=" text-[16px]">Neque porro quisquam est, qui dolore ipsum quia dolor sit amet, consectetur adipisci velit, sed quia non incidunt lores ta porro ame. numquam eius modi tempora incidunt lores ta porro ame. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed laoreet neque ac congue commodo. Integer vitae semper nunc, et interdum nunc.</p>

                            <div

                                className="mb-5 flex gap-3 items-center cursor-pointer">



                                <button
                                    onClick={() => {
                                        addToCart(product);
                                        setOpenCart(true);
                                    }}
                                    className="bg-[#6a9739] text-white rounded-md text-[14px] w-[276px] h-[34px] cursor-pointer"
                                >
                                    Add To Cart
                                </button>


                            </div>

                        </div>

                        <div className="h-px bg-[gray]" > </div>
                        <span>
                            Category : <span className="text-green-700 cursor-pointer" onClick={() => {

                            }}> Groceries</span>
                        </span>

                        <div className="relative mt-8">

                            <div className="text-[16px] font-semibold mt-5 p-1  absolute top-[-35px] left-43 bottom-20 bg-[#f8f6f3]" >Guaranteed Safe Checkout</div>
                            <div className="flex gap-5 justify-center border-2  p-4 border-[gray]">
                                <img src="/icons8-discover-card-48.png" alt="card" />
                                <img src="/icons8-visa-48.png" alt="card" />
                                <img src="/icons8-discover-card-48.png" alt="card" />
                                <img src="/icons8-visa-48.png" alt="card" />
                            </div>
                        </div>

                    </div>

                </div>

                <div className="h-px bg-[gray] w-[80%] ml-35" > </div>

                <div className="mt-2 w-[1111px] ml-35">

                    <div className="flex gap-5 font-semibold ">
                        <p>Products Description :-</p>
                    </div>

                    <p className=" mt-5 ">
                        Neque porro quisquam est, qui dolore ipsum quia dolor sit amet, consectetur adipisci velit, sed quia non incidunt lores ta porro ame. numquam eius modi tempora incidunt lores ta porro ame.
                    </p>
                </div>


                <div className=" mt-25 ml-35">
                    <h1 className="text-[34px] font-semibold mb-10">Related products</h1>

                    <div className=" flex  items-center gap-5">

                        <div className='flex flex-col items-center' >

                            <img className='w-[285px] h-[285px]' src={products[3].image} alt="UA" />

                            <Link to={`/product/4`} className='flex flex-col items-center' >

                                <p className='text-[14px]'>Groceries</p>
                                <p className='text-[16px] font-bold' >{products[3].name}</p>
                                <p>⭐⭐⭐⭐</p>
                                <p className='text-[15px] font-bold' > ${products[3].price}</p>

                            </Link>
                        </div>

                        <div className='flex flex-col items-center' >

                            <img className='w-[285px] h-[285px]' src={products[9].image} alt="UA" />

                            <Link to={`/product/10`} className='flex flex-col items-center' >

                                <p className='text-[14px]'>Groceries</p>
                                <p className='text-[16px] font-bold' >{products[9].name}</p>
                                <p>⭐⭐⭐⭐</p>
                                <p className='text-[15px] font-bold' >

                                    <span className="line-through text-[gray]">$50 </span> ${products[9].price}
                                </p>

                            </Link>
                        </div>

                        <div className='flex flex-col items-center' >

                            <img className='w-[285px] h-[285px]' src={products[2].image} alt="UA" />

                            <Link to={`/product/3`} className='flex flex-col items-center' >

                                <p className='text-[14px]'>Groceries</p>
                                <p className='text-[16px] font-bold' >{products[2].name}</p>
                                <p>⭐⭐⭐⭐</p>
                                <p className='text-[15px] font-bold' > ${products[2].price}</p>

                            </Link>
                        </div>

                        <div className='flex flex-col items-center' >

                            <img className='w-[285px] h-[285px]' src={products[6].image} alt="UA" />

                            <Link to={`/product/7`} className='flex flex-col items-center' >

                                <p className='text-[14px]'>Groceries</p>
                                <p className='text-[16px] font-bold' >{products[6].name}</p>
                                <p>⭐⭐⭐⭐</p>
                                <p className='text-[15px] font-bold' ><span className="line-through text-[gray]">$30 </span> ${products[6].price}</p>

                            </Link>
                        </div>

                    </div>
                </div>

            </div>


            {openCart && (
                <div
                    className="fixed inset-0 bg-black/50 flex justify-end"
                    onClick={() => setOpenCart(false)}
                >
                    <div
                        className="w-[450px] h-full bg-white shadow-lg  transition-transform duration-300 translate-x-0"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Cart
                            products={cartItems}
                            onRemove={(id) => setCartItems(prev => prev.filter(item => item.id !== id))}

                            onIncrease={(id) => setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))}

                            onDecrease={(id) => setCartItems(prev => prev.map(item => item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item))}
                        />

                    </div>
                </div>
            )}
            <Footer />

        </>
    )
}




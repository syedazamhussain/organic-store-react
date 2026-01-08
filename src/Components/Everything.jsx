import { Footer, NavBAr } from './Home'
import { Link } from 'react-router-dom'
import { products } from './products'
import { useState } from 'react';

export function Everything() {

    const [search, setSearch] = useState("");
    const [price, setPrice] = useState(0);

    // FILTER LOGIC

    const filteredProducts = products.filter(item => {
        const matchSearch =
            search &&
            item.name.toLowerCase().includes(search.toLowerCase());

        const matchPrice =
            price > 0 && item.price <= price;

        return matchSearch || matchPrice;
    });

    return (
        <>
            <NavBAr />

            <div className="flex px-30  py-15 h-full bg-gray-200 ">

                {/* LEFT SIDE */}
                <div className="pr-10 w-[300px] ">

                    {/* SEARCH BAR */}

                    <div className='flex gap-2 items-center justify-center mb-5'>
                        <input
                            className="border p-2 bg-white w-100"
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />


                    </div>

                    {/* PRICE FILTER */}
                    <div className="flex flex-col gap-4 mb-6">
                        <h1 className="text-[20px]">Filter by price</h1>

                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                        />

                        <p>Max Price: ${price}</p>
                    </div>

                    {/* FILTERED RESULTS (LEFT SIDE ONLY) */}


                    <div className="flex flex-col gap-4">
                        {filteredProducts.length === 0 ? (
                            <p className="text-gray-500">No products</p>
                        ) : (
                            filteredProducts.map(item => (
                                <Link to={`/product/${item.id}`} key={item.id}>
                                    <div className="w-[230px] flex flex-col gap-2 cursor-pointer">
                                        <img
                                            className="w-full"
                                            src={item.image}
                                            alt={item.name}
                                        />
                                        <p className="text-[#8bc34a] font-semibold">
                                            {item.name}
                                        </p>
                                        <p>${item.price}</p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="w-px bg-[#80808076]"></div>

                {/* RIGHT SIDE */}
                <div className="pl-15">
                    <div className="flex flex-col gap-4 mb-9">
                        <p>
                            <Link to="/home">
                                <span className="cursor-pointer">Home / </span>
                            </Link>
                            <span>Shop</span>
                        </p>

                        <h1 className="text-[52px] text-[#8bc34a] font-['Merriweather',serif] font-extrabold">
                            Shop
                        </h1>
                    </div>

                    <div className="grid grid-cols-3 gap-5">
                        {products.map(item => (
                            <div key={item.id} className="flex flex-col items-center">
                                <img
                                    className="w-[285px] h-[285px]"
                                    src={item.image}
                                    alt={item.name}
                                />
                                <Link to={`/product/${item.id}`}>
                                    <p className="font-bold">{item.name}</p>
                                </Link>
                                <p>⭐⭐⭐⭐⭐</p>
                                <p className="font-bold">${item.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

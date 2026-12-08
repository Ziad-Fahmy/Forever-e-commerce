import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';
import AOS from 'aos';

const LatestCollection = () => {

    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, [])

    // Products render after AOS.init() in App.jsx, so rescan the DOM
    // to pick up the per-item data-aos attributes added below.
    useEffect(() => {
        if (latestProducts.length) {
            AOS.refreshHard();
        }
    }, [latestProducts])

    return (
        <div className='my-10 mx-10' >
            <div className='text-center py-8 text-3xl'
                data-aos='fade-left'>
                <Title text1={"LATEST"} text2={"COLLECTION"} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Discover the latest trends and styles in our new collection. From classic
                    pieces to modern designs, we have something for everyone.
                </p>
            </div>

            {/* Reandring Products */}

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
            lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    latestProducts.map((item, index) => (
                        <ProductItem
                            key={index}
                            data-aos='fade-right'
                            data-aos-once='false'
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default LatestCollection
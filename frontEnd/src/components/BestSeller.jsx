import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const getBestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(getBestProduct.slice(0, 5));
    }, [])

    return (
        <div className='my-10 '>
            <div className='text-center text-3xl py-8'
            data-aos='fade-left'
            data-aos-once='false'>
                <Title
                    text1={'BEST'}
                    text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-sm sm:text-sm md:text-base text-gray-600 mt-5'>
                    Discover our top-rated best sellers, loved by customers worldwide!
                </p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 '>
                {bestSeller.map((item, index) => (
                    <ProductItem
                        data-aos='fade-right'
                        data-aos-once='false'
                        key={index}
                        id={item._id}
                        name={item.name}
                        image={item.image}
                        price={item.price} />
                ))}
            </div>

        </div>
    )
}

export default BestSeller
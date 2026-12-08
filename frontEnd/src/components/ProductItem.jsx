import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({id, image, name, price, ...props}) => {

    const {currency} = useContext(ShopContext);


  return (
    <Link
    {...props}
    className='text-gray-700 cursor-pointer'
    to={`/product/${id}`}>
    <div className='overflow-hidden'>
        <img src={image[0]} alt={name[0]} 
        className='hover:scale-110 transition ease-in-out'/>
    </div>
    <p className='py-3 pb-1 text-sm'>{name}</p>
    <p className='font-medium text-sm'>{currency}{price}</p>
    </Link>    
)
}

export default ProductItem
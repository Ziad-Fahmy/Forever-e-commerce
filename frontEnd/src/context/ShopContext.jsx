import { createContext, useState, useEffect } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = '$';
    const delivery_fee = 10;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [orders, setOrders] = useState(() => {
        try {
            const storedOrders = localStorage.getItem('forever_orders');
            const parsed = storedOrders ? JSON.parse(storedOrders) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('forever_orders', JSON.stringify(orders));
    }, [orders]);


    const addToCart = async (itemId, size) => {

        if (!size) {
            toast.error('Select Product Size');
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }

        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        setCartItems(cartData);
        toast.success('Product added to cart');
    }

    const getCartcount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                if (cartItems[items][item] > 0) {
                    totalCount += cartItems[items][item];
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = (itemId, size, quantity) => {
        const cartData = structuredClone(cartItems);

        if (!cartData[itemId]) {
            return;
        }

        if (quantity <= 0) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        } else {
            cartData[itemId][size] = quantity;
        }

        setCartItems(cartData);
    }

    const removeFromCart = (itemId, size) => {
        const cartData = structuredClone(cartItems);

        if (!cartData[itemId]) {
            return;
        }

        delete cartData[itemId][size];
        if (Object.keys(cartData[itemId]).length === 0) {
            delete cartData[itemId];
        }

        setCartItems(cartData);
        toast.success('Removed from cart');
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            const itemInfo = products.find((product) => product._id === itemId);
            if (!itemInfo) {
                continue;
            }
            for (const size in cartItems[itemId]) {
                if (cartItems[itemId][size] > 0) {
                    totalAmount += itemInfo.price * cartItems[itemId][size];
                }
            }
        }
        return totalAmount;
    }

    const clearCart = () => {
        setCartItems({});
    }

    const placeOrder = (order) => {
        const newOrder = {
            _id: `ORD-${Date.now().toString(36).toUpperCase()}`,
            ...order,
            status: 'Order Placed',
            payment: false,
            date: Date.now()
        };
        setOrders((prev) => [newOrder, ...prev]);
        return newOrder;
    }

    const value = {
        products,
        currency,
        delivery_fee,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItems,
        addToCart,
        getCartcount,
        updateQuantity,
        removeFromCart,
        getCartAmount,
        clearCart,
        orders,
        placeOrder
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}


export default ShopContextProvider;
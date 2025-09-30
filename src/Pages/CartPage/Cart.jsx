
import './Cart.css';
import { useEffect, useState } from 'react';

function CartPage() {
    const [productsInCart, setProductsInCart] = useState([]);
    const [orderValue, setOrderValue] = useState(0);

    useEffect(() => {
        // Load cart from localStorage
        const storedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
        setProductsInCart(storedCart);

        // Calculate order value
        const total = storedCart.reduce((acc, product) => acc + product.price * (product.quantity || 1), 0);
        setOrderValue(total);
    }, []);

    return (
        <div className='d-flex'>
            {/* Left side - list of products */}
            <div className='listOfProducts w-75 d-flex flex-column row-gap-3 py-3'>
                {productsInCart.length > 0 ? (
                    productsInCart.map((product) => (
                        <div key={product.id} className='productInCart'>
                            <img src={product.thumbnail} alt={product.title} width={'250px'} />
                            <div className='productInCartDetails'>
                                <h1>{product.title}</h1>
                                <h6>{product.description}</h6>
                                <h6>Quantity: {product.quantity || 1}</h6>
                            </div>
                        </div>
                    ))
                ) : (
                    <h2>No items in cart</h2>
                )}
            </div>

            {/* Right side - order summary */}
            <div className='orderSummary w-25 p-3'>
                <h1>Order Summary</h1>
                <div className='productsInOrder d-flex flex-column row-gap-3'>
                    {productsInCart.map((product) => (
                        <div key={product.id} className='d-flex'>
                            <img src={product.thumbnail} alt={product.title} width={'150px'} />
                            <div className='productInCartDetails px-2'>
                                <h4>{product.title}</h4>
                                <h6>Quantity: {product.quantity || 1}</h6>
                                <h6>Price: ${product.price}</h6>
                            </div>
                        </div>
                    ))}
                </div>

                <h2 className='mt-3'>Order Total: ${orderValue.toFixed(2)}</h2>
            </div>
        </div>
    );
}

export default CartPage;

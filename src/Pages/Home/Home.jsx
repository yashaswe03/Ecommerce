import './Home.css';
import React, { useEffect, useState } from 'react';
import Carousel from '../../Components/Carousel/Carousel';
import CategoryCard from '../../Components/CategoryCard';
import axios from 'axios';
import ProductCard from '../../Components/ProductCard';

function Home() {
    const [storeProducts, setStoreProducts] = useState([]);

    useEffect(() => {
        async function getProducts() {
            const response = await axios.get('https://dummyjson.com/products?limit=15');
            setStoreProducts(response.data.products);
        }
        getProducts();
    }, []);

    // Function to add to cart
    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
        const index = cart.findIndex((item) => item.id === product.id);

        if (index >= 0) {
            // If already in cart, increase quantity
            cart[index].quantity = (cart[index].quantity || 1) + 1;
        } else {
            // Add new product with quantity 1
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cartItems", JSON.stringify(cart));
        alert(`${product.title} added to cart!`);
    };

    return (
        <>
            <Carousel />

            {/* Categories */}
            <div>
                <h1>Categories</h1>
                <div className='d-flex justify-content-start column-gap-3'>
                    <CategoryCard fileName={'food.png'} categoryName={'Food'} />
                    <CategoryCard fileName={'Clothes.png'} categoryName={'Clothes'} />
                    <CategoryCard fileName={'kitchen.png'} categoryName={'Kitchen Appliances'} />
                    <CategoryCard fileName={'furniture.png'} categoryName={'Furniture'} />
                </div>
            </div>

            {/* Products */}
            <div>
                <h1>Products</h1>
                <div className='d-flex justify-content-start column-gap-3 row-gap-3 flex-wrap'>
                    {storeProducts.length > 0 &&
                        storeProducts.map((product) => (
                            <div key={product.id}>
                                <ProductCard product={product} />
                                <button
                                    className="btn btn-primary mt-2"
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))}
                </div>
            </div>

            <br /><br /><br /><br /><br /><br /><br /><br /><br />
        </>
    );
}

export default Home;

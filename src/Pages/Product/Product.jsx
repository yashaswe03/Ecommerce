
import './Product.css'; 
import { useState, useEffect } from 'react';
import ProductCarousel from '../../Components/ProductCarousel/ProductCarousel';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function Product() {
    const [product, setProduct] = useState({});
    const { id } = useParams();

    useEffect(() => {
        async function productDetails() {
            if (id) {
                let res = await axios.get('https://dummyjson.com/products/' + id);
                setProduct(res.data);
            }
        }
        productDetails();
    }, [id]);

    const addToCart = (product) => {
        if (!product || !product.id) return;

        let cart = JSON.parse(localStorage.getItem("cartItems")) || [];
        const index = cart.findIndex((item) => item.id === product.id);

        if (index >= 0) {
            cart[index].quantity = (cart[index].quantity || 1) + 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cartItems", JSON.stringify(cart));
        alert(`${product.title} added to cart!`);
    };

    return (
        <>
            {product && product.id ? (
                <div className='ProductPage d-flex'>
                    {/* Left Side - Images */}
                    <div className='productImagesDiv halfDiv d-flex justify-content-center align-items-center'>
                        <ProductCarousel images={product.images} />
                    </div>

                    {/* Right Side - Info */}
                    <div className='productInfoDiv halfDiv d-flex align-items-start'>
                        <div className='d-flex flex-column row-gap-3 p-4'>
                            <h1>{product.title}</h1>
                            <h3>Price: ${product.price}</h3>
                            <h5>Category: {product.category}</h5>
                            <p>{product.description}</p>
                            <button 
                                className='btn btn-primary btn-lg w-25' 
                                onClick={() => addToCart(product)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <h2 className='p-5'>Loading product...</h2>
            )}
        </>
    );
}

export default Product;

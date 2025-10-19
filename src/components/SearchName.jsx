import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import axios from 'axios';
import '../pages/home/HomePage.css';
import Product from '../pages/home/Product';

export default function SearchPage({ loadCart }) {
    const [searchParams] = useSearchParams();
    const [results, setResults] = useState([]);
    const query = searchParams.get('query') || '';

    // const [addedToCart, setAddedToCart] = useState(false);

    // const addToCart = async (productId) => {
    //     await axios.post('/api/cart-items', {
    //         productId: productId,
    //         quantity: 1
    //     });
    //     setAddedToCart(true);
    //     setTimeout(() => {
    //         setAddedToCart(false);
    //     }, 2000);
    //     await loadCart();
    // };

    useEffect(() => {
        if (query.trim() !== '') {
            const fetchSearchResults = async () => {
                const response = await axios.get(`/api/products?search=${query}`);
                setResults(response.data);
            };
            fetchSearchResults();
        }
    }, [query]);

    return (
        <div className="home-page">
            <h2>Search results for "{query}"</h2>
            <Link to="/checkout">Go to Checkout</Link>
            <div className="products-grid">
                {results.length > 0 ? (
                    results.map(foundProduct => (
                        <Product key={foundProduct.id} product={foundProduct} loadCart={loadCart} />
                    ))
                ) : (
                    <p>No products found.</p>
                )}
            </div>
        </div>
    );
}

import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import './HomePage.css'
import axios from 'axios';
import ProductGrid from './ProductGrid';
export default function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const fetchProducts = async () => {
            const response = await axios.get('/api/products');
            setProducts(response.data);
        };
        fetchProducts();
    }, []);

    return (
        <>
            <title>Ecommerce Project</title>
            <Header cart={cart} />
            <div className="home-page">
                <ProductGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}

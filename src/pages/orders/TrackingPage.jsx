import './TrackingPage.css'
import { Link, useParams } from "react-router";
import Header from "../../components/Header";
import { useEffect, useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';

export default function TrackingPage({cart}) {
    const { orderId, productId } = useParams();
    const [orderProduct, setOrderProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await axios.get(`/api/orders/${orderId}?expand=products`);
                const order = response.data;

                if (!order || !order.products) {
                    throw new Error('Order or products not found.');
                }

                const found = order.products.find(
                    (p) => String(p.product.id) === String(productId)
                );

                if (!found) {
                    throw new Error('Product not found in this order.');
                }

                setOrderProduct(found);
            } catch (err) {
                console.error('Error fetching order:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [orderId, productId]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;
    if (!orderProduct) return <div>Product not found.</div>;

    const product = orderProduct.product;

    return (
        <>
            <title>Ecommerce Project - Tracking</title>
            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        Arriving on {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">{product.name}</div>
                    <div className="product-info">Quantity: {orderProduct.quantity}</div>

                    <img
                        className="product-image"
                        src={`/${product.image}`}
                        alt={product.name}
                    />

                    <div className="progress-labels-container">
                        <div className="progress-label">Preparing</div>
                        <div className="progress-label current-status">Shipped</div>
                        <div className="progress-label">Delivered</div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar"></div>
                    </div>
                </div>
            </div>
        </>
    );
}

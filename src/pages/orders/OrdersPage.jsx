import Header from '../../components/Header';
import './OrdersPage.css'
import { useEffect, useState } from 'react';
import axios from 'axios';
import OrderHeader from './OrderHeader';
import OrdersDetails from './OrdersDetails';

export default function OrdersPage({ cart, loadCart }) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const response = await axios.get('/api/orders?expand=products');
            setOrders(response.data);
        };
        fetchOrders();
    }, []);

    return (
        <>
            <title>Ecommerce Project - Orders</title>

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {orders.map((order) => {
                        return (
                            <div key={order.id} className="order-container">
                                <OrderHeader order={order} />
                                <OrdersDetails order={order} loadCart={loadCart} />
                            </div>
                        );
                    })}

                </div>
            </div>
        </>
    );
}

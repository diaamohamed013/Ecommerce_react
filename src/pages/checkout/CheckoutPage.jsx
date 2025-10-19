import './CheckoutPage.css'
import './CheckoutPage-Header.css'
import { useEffect, useState } from "react";
import axios from "axios";
import CheckoutHeader from "./CheckoutHeader";
import OrderPaymentSummary from "./orderPaymentSummary";
import OrderSummary from './OrderSummary';
import { Link } from 'react-router';

export default function CheckoutPage({ cart, loadCart }) {

    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    const fetchPaymentSummary = async () => {
        const response = await axios.get('/api/payment-summary');
        setPaymentSummary(response.data);
    };

    useEffect(() => {
        const fetchAll = async () => {
            await loadCart();
            await fetchPaymentSummary();

            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
            setDeliveryOptions(response.data);
        };
        fetchAll();
    }, []);

    return (
        <>
            <title>Ecommerce Project - Checkout</title>

            <CheckoutHeader paymentSummary={paymentSummary} />

            {
                cart.length > 0 ?
                    (
                        <div className="checkout-page">
                            <div className="page-title">Review your order</div>

                            <div className="checkout-grid">
                                <OrderSummary deliveryOptions={deliveryOptions} fetchPaymentSummary={fetchPaymentSummary} cart={cart} loadCart={loadCart} />
                                <OrderPaymentSummary loadCart={loadCart} paymentSummary={paymentSummary} />
                            </div>
                        </div>
                    )
                    :
                    (
                        <>
                            <div className="checkout-page">
                                Your cart is empty. Please add items to your cart before proceeding to checkout.
                            </div>
                            <Link className="back-to-home-link link-primary" to="/">
                                Back to Home
                            </Link>
                        </>
                    )
            }
        </>
    );
}

import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import DeliveryOptions from "./DeliveryOptions";
import axios from "axios";

export default function OrderSummary({ deliveryOptions, cart, loadCart, fetchPaymentSummary }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {
                const selectedDeliveryOption = deliveryOptions.find((deliveryOptionItem) => {
                    return deliveryOptionItem.id === cartItem.deliveryOptionId
                });

                const updateItem = async () => {
                    await axios.put(`/api/cart-items/${cartItem.productId}`,{
                        quantity: cartItem.quantity + 1
                    });
                    await loadCart();
                    await fetchPaymentSummary();
                };

                const deleteItem = async () => {
                    await axios.delete(`/api/cart-items/${cartItem.productId}`);
                    await loadCart();
                    await fetchPaymentSummary();
                };
                return (
                    <div key={cartItem.productId} className="cart-item-container">
                        <div className="delivery-date">
                            Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItem.product.name}
                                </div>
                                <div className="product-price">
                                    {formatMoney(cartItem.product.priceCents)}
                                </div>
                                <div className="product-quantity">
                                    <span>
                                        Quantity: <span className="quantity-label">
                                            {cartItem.quantity}
                                        </span>
                                    </span>
                                    <span className="update-quantity-link link-primary" onClick={updateItem}>
                                        Update
                                    </span>
                                    <span className="delete-quantity-link link-primary" onClick={deleteItem}>
                                        Delete
                                    </span>
                                </div>
                            </div>
                            <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} fetchPaymentSummary={fetchPaymentSummary} />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

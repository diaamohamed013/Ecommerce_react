import { Link, useNavigate } from 'react-router'
import './Header.css'
import { useState } from 'react';

export default function Header({ cart }) {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const serachTermChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const navigateToSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() !== '') {
            navigate(`/search?query=${encodeURIComponent(searchTerm)}`);
            setSearchTerm('');
        }
    };
    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });
    return (
        <>
            <div className="header">
                <div className="left-section">
                    <Link to="/" className="header-link">
                        <img className="logo"
                            src="/images/logo-white.png" />
                        <img className="mobile-logo"
                            src="/images/mobile-logo-white.png" />
                    </Link>
                </div>

                <form onSubmit={navigateToSearch} className="middle-section">
                    <div className="middle-section">
                        <input className="search-bar" type="text" placeholder="Search By Name" value={searchTerm} onChange={serachTermChange} />

                        <button className="search-button" type='submit'>
                            <img className="search-icon" src="/images/icons/search-icon.png" />
                        </button>
                    </div>
                </form>

                <div className="right-section">
                    <Link className="orders-link header-link" to="/orders">
                        <span className="orders-text">Orders</span>
                    </Link>

                    <Link className="cart-link header-link" to="/checkout">
                        <img className="cart-icon" src="/images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </Link>
                </div>
            </div>
        </>
    );
}

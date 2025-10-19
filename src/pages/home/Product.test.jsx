// Integration test for Product component

import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, vi } from "vitest";
import Product from "./Product";
import axios from "axios";
import userEvent from "@testing-library/user-event";

vi.mock('axios');

describe('Product Component', () => {
    let product;
    let loadCart;
    beforeEach(() => {
        product = {
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
                stars: 4.5,
                count: 87
            },
            priceCents: 1090,
            keywords: ["socks", "sports", "apparel"]
        };
        loadCart = vi.fn();
    });

    it('renders the product name', () => {
        render(
            <Product loadCart={loadCart} product={product} />
        );
        expect(screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')).toBeInTheDocument();
        expect(screen.getByText('$10.90')).toBeInTheDocument();
        expect(screen.getByTestId('product-image')).toHaveAttribute('src', 'images/products/athletic-cotton-socks-6-pairs.jpg');
        expect(screen.getByTestId('product-rating-stars-image')).toHaveAttribute('src', 'images/ratings/rating-45.png');
    });

    it('add product to cart' , async()=> {
        render(
            <Product loadCart={loadCart} product={product} />
        );

        const user = userEvent.setup();
        const addTocartBtn = screen.getByTestId('add-to-cart-button');
        await user.click(addTocartBtn);

        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 1
        });
        expect(loadCart).toHaveBeenCalled();
        expect(screen.getByText('Added')).toBeInTheDocument();
    });
});

// To run this test, use the command:
// npx vitest run src/pages/home/Product.test.jsx
// OR
// npx vitest --watch to run test in watch mode
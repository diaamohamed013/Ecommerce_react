import Product from "./Product";

export default function ProductGrid({ products, loadCart}) {
    return (
        <div className="products-grid">
            {products.length > 0 && products.map((product) => {
                return (
                    <Product key={product.id} product={product} loadCart={loadCart} />
                );
            })}
        </div>
    );
}

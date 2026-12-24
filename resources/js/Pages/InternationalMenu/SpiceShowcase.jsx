import { useState } from "react";
import useCartStore from "@/store/Store";
import ProductModal from "@/Components/ProductModal/ProductModal";
import { productImage } from "@/utils/productImage";

const SpiceShowcase = ({ products = [] }) => {
    const { cartItems, addItem, removeItem } = useCartStore();
    const [selectedProduct, setSelectedProduct] = useState(null);

    const toggleItem = (product) => {
        const selected = cartItems.some((item) => item.id === product.id);
        selected ? removeItem(product.id) : addItem(product);
    };

    return (
        <section className="page-shell">
            <h2 className="section-title">
                Top-notch <em>spices.</em>
            </h2>
            <p className="section-lead">
                Mouth-watering blends for suya nights at home.
            </p>

            {products.length ? (
                <div className="menu-grid" style={{ marginTop: 28 }}>
                    {products.map((spice) => {
                        const selected = cartItems.some(
                            (item) => item.id === spice.id
                        );
                        return (
                            <article className="menu-card" key={spice.id}>
                                <div
                                    className="menu-photo"
                                    onClick={() => setSelectedProduct(spice)}
                                >
                                    <img
                                        src={productImage(spice.product_image)}
                                        alt={spice.name}
                                    />
                                </div>
                                <div className="menu-info">
                                    <div>
                                        <h3>{spice.name}</h3>
                                        <p>
                                            {spice.description ||
                                                "Republick spice, ready to travel."}
                                        </p>
                                    </div>
                                    <div className="menu-action">
                                        <strong>
                                            £{Number(spice.price || 0).toFixed(2)}
                                        </strong>
                                        <button
                                            type="button"
                                            className={selected ? "is-added" : ""}
                                            onClick={() => toggleItem(spice)}
                                        >
                                            {selected ? "Remove" : "Add +"}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="empty-state">No spices available right now.</div>
            )}

            {selectedProduct ? (
                <ProductModal
                    show={Boolean(selectedProduct)}
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            ) : null}
        </section>
    );
};

export default SpiceShowcase;

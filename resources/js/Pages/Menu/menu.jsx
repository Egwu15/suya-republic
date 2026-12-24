import { useMemo, useState } from "react";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import ProductModal from "@/Components/ProductModal/ProductModal";
import useCartStore from "@/store/Store";
import { productImage } from "@/utils/productImage";

const OurMenu = ({ products = [], categories = {} }) => {
    const { cartItems, addItem, removeItem } = useCartStore();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [activeCategory, setActiveCategory] = useState("all");

    const categoryList = categories?.data || [];

    const visibleProducts = useMemo(() => {
        if (activeCategory === "all") {
            return products;
        }
        return products.filter(
            (product) => String(product.category_id) === String(activeCategory)
        );
    }, [activeCategory, products]);

    const toggleItem = (product) => {
        const selected = cartItems.some((item) => item.id === product.id);
        selected ? removeItem(product.id) : addItem(product);
    };

    return (
        <SiteLayout>
            <PageHero
                eyebrow="Straight from the grill"
                title="Pick your"
                accent="favourite."
                copy="Charcoal suya, Lagos shawarma and proper sides. Add what you want, then check out from your bag."
            />
            <section className="page-shell">
                <h2 className="section-title">
                    Full <em>menu.</em>
                </h2>
                <div className="category-tabs" role="tablist" aria-label="Menu categories">
                    <button
                        type="button"
                        className={activeCategory === "all" ? "active" : ""}
                        onClick={() => setActiveCategory("all")}
                    >
                        All
                    </button>
                    {categoryList.map((category) => (
                        <button
                            type="button"
                            key={category.id}
                            className={
                                String(activeCategory) === String(category.id)
                                    ? "active"
                                    : ""
                            }
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {visibleProducts.length ? (
                    <div className="menu-grid">
                        {visibleProducts.map((product) => {
                            const selected = cartItems.some(
                                (item) => item.id === product.id
                            );
                            return (
                                <article className="menu-card" key={product.id}>
                                    <div
                                        className="menu-photo"
                                        onClick={() => setSelectedProduct(product)}
                                    >
                                        <img
                                            src={productImage(product.product_image)}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="menu-info">
                                        <div>
                                            <h3>{product.name}</h3>
                                            <p>
                                                {product.description ||
                                                    "Fresh from the charcoal, packed and ready to go."}
                                            </p>
                                        </div>
                                        <div className="menu-action">
                                            <strong>
                                                £{Number(product.price || 0).toFixed(2)}
                                            </strong>
                                            <button
                                                type="button"
                                                className={selected ? "is-added" : ""}
                                                onClick={() => toggleItem(product)}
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
                    <div className="empty-state">No items in this category yet.</div>
                )}
            </section>
            {selectedProduct ? (
                <ProductModal
                    show={Boolean(selectedProduct)}
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            ) : null}
        </SiteLayout>
    );
};

export default OurMenu;

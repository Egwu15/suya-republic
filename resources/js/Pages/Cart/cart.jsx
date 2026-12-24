import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import ViewProduct from "@/Components/ViewProduct/ViewProduct";
import useCartStore from "@/store/Store";
import { productImage } from "@/utils/productImage";

const Cart = ({ cartAdded, products }) => {
    const { cartItems, removeItem, updateItemQuantity, calculateTotal } =
        useCartStore();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [viewModal, setViewModal] = useState(false);
    const [orderType, setOrderType] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const storedOrderType = localStorage.getItem("orderType");
        setOrderType(storedOrderType || "collect");
    }, []);

    useEffect(() => {
        if (!cartAdded && products?.length) {
            const productIds = products.map((product) => product.id);
            router.post("/cart", { product_ids: productIds });
        }
    }, [products, cartAdded]);

    const handleCheckout = () => {
        if (orderType === "collect") {
            router.visit("/checkout");
        } else {
            setShowModal(true);
        }
    };

    const handleDeliverToMe = () => {
        window.location.href =
            "https://deliveroo.co.uk/menu/manchester/hulme-park/suya-republick-and-grill?utm_campaign=organic&utm_medium=referrer&utm_source=menu_share";
    };

    const handleCollect = () => {
        window.location.href = "/checkout";
    };

    return (
        <SiteLayout showBasket={false}>
            <ToastContainer />
            <PageHero
                eyebrow="Your bag"
                title="Ready to"
                accent="eat."
                copy="Check the order, then collect from Chester Road or send it out."
                actions={false}
            />
            <section className="page-shell">
                <div className="cart-layout">
                    <div>
                        <h2 className="section-title">
                            Your <em>bag.</em>
                        </h2>
                        <p className="section-lead">
                            {cartItems.length
                                ? `${cartItems.length} item${
                                      cartItems.length === 1 ? "" : "s"
                                  } ready.`
                                : "Your bag is empty."}
                        </p>
                        {cartItems.length ? (
                            cartItems.map((item) => (
                                <article className="cart-item" key={item.id}>
                                    <img
                                        src={productImage(item.product_image)}
                                        alt={item.name}
                                        onClick={() => {
                                            setSelectedProduct(item);
                                            setViewModal(true);
                                        }}
                                    />
                                    <div>
                                        <h3>{item.name}</h3>
                                        <p>£{item.price}</p>
                                    </div>
                                    <div className="qty-controls">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateItemQuantity(item.id, -1)
                                            }
                                        >
                                            –
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateItemQuantity(item.id, 1)
                                            }
                                        >
                                            +
                                        </button>
                                        <button
                                            type="button"
                                            className="icon-btn"
                                            onClick={() => removeItem(item.id)}
                                            aria-label={`Remove ${item.name}`}
                                        >
                                            ×
                                        </button>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="empty-state">
                                No items yet. Head to the menu and add something
                                hot.
                            </div>
                        )}
                    </div>
                    <aside className="panel">
                        <h3>Order summary</h3>
                        <p>Items · {cartItems.length}</p>
                        <p>
                            <strong>
                                Total · £
                                {Number(calculateTotal() || 0).toFixed(2)}
                            </strong>
                        </p>
                        <button
                            type="button"
                            className="site-btn"
                            onClick={handleCheckout}
                            disabled={!cartItems.length}
                        >
                            Proceed to checkout
                        </button>
                    </aside>
                </div>
            </section>

            {showModal && (
                <div
                    className="modal fade show"
                    tabIndex="-1"
                    style={{
                        display: "block",
                        background: "rgba(0, 0, 0, 0.5)",
                    }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Cart action</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <button
                                    type="button"
                                    className="site-btn"
                                    onClick={handleCollect}
                                    style={{ width: "100%", marginBottom: 12 }}
                                >
                                    I’ll collect
                                </button>
                                <button
                                    type="button"
                                    className="site-btn"
                                    onClick={handleDeliverToMe}
                                    style={{ width: "100%" }}
                                >
                                    Deliver to me
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {viewModal && selectedProduct ? (
                <ViewProduct
                    show={viewModal}
                    product={selectedProduct}
                    onClose={() => {
                        setViewModal(false);
                        setSelectedProduct(null);
                    }}
                />
            ) : null}
        </SiteLayout>
    );
};

export default Cart;

import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";

const OrderOnline = () => {
    const handleDeliverToMe = () => {
        window.location.href =
            "https://deliveroo.co.uk/menu/manchester/hulme-park/suya-republick-and-grill?utm_campaign=organic&utm_medium=referrer&utm_source=menu_share";
    };

    const handleCollect = () => {
        localStorage.setItem("orderType", "collect");
        window.location.href = "/menu";
    };

    return (
        <SiteLayout>
            <PageHero
                eyebrow="How do you want it?"
                title="Order"
                accent="hot."
                copy="Collect from Chester Road, or get it delivered around Manchester."
                actions={false}
            />
            <section className="page-shell">
                <div className="order-grid">
                    <article className="order-card">
                        <p className="eyebrow">Pickup</p>
                        <h2 className="section-title">
                            I’ll <em>collect.</em>
                        </h2>
                        <p className="section-lead">
                            Plan ahead and pick up from 303 Chester Road.
                        </p>
                        <button
                            type="button"
                            className="site-btn"
                            onClick={handleCollect}
                        >
                            I’ll collect
                        </button>
                    </article>
                    <article className="order-card">
                        <p className="eyebrow">Delivery</p>
                        <h2 className="section-title">
                            Bring it <em>over.</em>
                        </h2>
                        <p className="section-lead">
                            Delivery is handled by Deliveroo around Manchester.
                        </p>
                        <button
                            type="button"
                            className="site-btn"
                            onClick={handleDeliverToMe}
                        >
                            Deliver to me
                        </button>
                    </article>
                </div>
            </section>
        </SiteLayout>
    );
};

export default OrderOnline;

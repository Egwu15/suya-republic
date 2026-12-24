import { Link } from "@inertiajs/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import success from "../../../assets/img/icons/image.png";

const Receipt = ({ data }) => {
    return (
        <SiteLayout showBasket={false}>
            <ToastContainer />
            <PageHero
                eyebrow="Order confirmed"
                title="Thank"
                accent="you."
                copy="Your order will be processed within 15 minutes during opening hours."
                actions={false}
            />
            <section className="page-shell">
                <div className="panel" style={{ maxWidth: 640, margin: "0 auto" }}>
                    <img src={success} alt="Success" width={80} />
                    <h2>Purchase complete</h2>
                    <p>
                        <strong>Name:</strong> {data?.name}
                    </p>
                    <p>
                        <strong>Email:</strong> {data?.email}
                    </p>
                    <p>
                        <strong>Order number:</strong> #{data?.orderNo}
                    </p>
                    <p>
                        <strong>Total:</strong> {data?.total}
                    </p>
                    <Link className="site-btn" href="/">
                        Go home
                    </Link>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Receipt;

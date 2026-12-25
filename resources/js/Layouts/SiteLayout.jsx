import { useEffect } from "react";
import { Link } from "@inertiajs/react";
import SiteHeader from "@/Components/SiteHeader";
import SiteFooter from "@/Components/SiteFooter";
import SitePopup from "@/Components/SitePopup";
import useCartStore from "@/store/Store";
import "../../css/suya-site.css";

const SiteLayout = ({ children, showBasket = true }) => {
    const cartItems = useCartStore((state) => state.cartItems);
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    useEffect(() => {
        document.body.classList.add("suya-site-body");
        return () => document.body.classList.remove("suya-site-body");
    }, []);

    return (
        <div className="suya-site">
            <SiteHeader />
            {children}
            <SiteFooter />
            {showBasket && cartCount > 0 ? (
                <Link className="mobile-basket" href="/cart">
                    <span>
                        View bag · {cartCount}{" "}
                        {cartCount === 1 ? "item" : "items"}
                    </span>
                    <strong>Continue →</strong>
                </Link>
            ) : null}
            <SitePopup />
        </div>
    );
};

export default SiteLayout;

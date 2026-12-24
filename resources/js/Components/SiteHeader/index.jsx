import { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import useCartStore from "@/store/Store";

const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/spices", label: "Spices" },
    { href: "/about", label: "Our brand" },
    { href: "/contact", label: "Talk to us" },
];

const SiteHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { url, props } = usePage();
    const user = props.auth?.user;
    const cartItems = useCartStore((state) => state.cartItems);
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );
    const path = url.split("?")[0];

    const closeMenu = () => setMenuOpen(false);

    const handleSignOut = () => {
        closeMenu();
        router.post("/logout");
    };

    return (
        <>
            <header className="site-header">
                <Link className="brand" href="/" aria-label="Suya Republick home">
                    <img
                        src="/assets/suya-republick-logo.png"
                        alt="Suya Republick"
                    />
                </Link>
                <nav aria-label="Main navigation">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={path === link.href ? "is-active" : ""}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="header-actions">
                    <Link className="header-btn header-btn-order" href="/order-online">
                        Order online
                    </Link>
                    {user ? (
                        <button
                            type="button"
                            className="header-btn header-btn-auth"
                            onClick={handleSignOut}
                        >
                            Sign out
                        </button>
                    ) : (
                        <Link className="header-btn header-btn-auth" href="/login">
                            Login / Signup
                        </Link>
                    )}
                    <Link
                        className="cart-pill"
                        href="/cart"
                        aria-label={`${cartCount} items in basket`}
                    >
                        <span>Bag</span>
                        <b>{cartCount}</b>
                    </Link>
                    <button
                        className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
                        type="button"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </header>

            {menuOpen && (
                <div className="mobile-nav">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={path === link.href ? "is-active" : ""}
                            onClick={closeMenu}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/order-online" onClick={closeMenu}>
                        Order online
                    </Link>
                    {user ? (
                        <button type="button" onClick={handleSignOut}>
                            Sign out
                        </button>
                    ) : (
                        <Link href="/login" onClick={closeMenu}>
                            Login / Signup
                        </Link>
                    )}
                </div>
            )}
        </>
    );
};

export default SiteHeader;

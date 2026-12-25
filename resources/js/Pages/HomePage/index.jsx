import { useEffect, useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import useCartStore from "@/store/Store";
import SiteHeader from "@/Components/SiteHeader";
import SiteFooter from "@/Components/SiteFooter";
import SitePopup from "@/Components/SitePopup";
import "../../../css/suya-site.css";
import "./homepage.css";

const featuredMenu = [
    {
        id: "featured-beef-suya",
        name: "Beef Suya",
        short: "Charcoal-grilled beef, onions & Republick yaji.",
        price: 11.5,
        category: "Suya",
        image: "/assets/suya-hero.jpg",
        badge: "Most wanted",
    },
    {
        id: "featured-chicken-suya",
        name: "Chicken Suya",
        short: "Tender chicken, smoky edges, proper Naija spice.",
        price: 11,
        category: "Suya",
        image: "/assets/chicken-suya.jpg",
    },
    {
        id: "featured-lamb-suya",
        name: "Lamb Suya XL",
        short: "A bigger charcoal portion, made for sharing.",
        price: 15.5,
        category: "Suya",
        image: "/assets/republick-platter.jpg",
        badge: "Serves two",
    },
    {
        id: "featured-mixed-shawarma",
        name: "Mixed Shawarma",
        short: "Chicken, beef, sausage, veg & Republick cream.",
        price: 12.99,
        category: "Shawarma",
        image: "/assets/suya-hero.jpg",
        badge: "Popular",
    },
    {
        id: "featured-jollof-turkey",
        name: "Jollof + Turkey",
        short: "Party jollof finished with peppered turkey.",
        price: 14,
        category: "Meals",
        image: "/assets/republick-platter.jpg",
    },
    {
        id: "featured-gizdodo",
        name: "Gizdodo",
        short: "Fried gizzard, plantain and pepper sauce.",
        price: 9.25,
        category: "Sides",
        image: "/assets/gizdodo.jpg",
    },
];

const fallbackCategories = ["All", "Suya", "Shawarma", "Meals", "Sides"];

const foodHints = [
    "suya",
    "shawarma",
    "jollof",
    "gizdodo",
    "chicken",
    "beef",
    "lamb",
    "turkey",
    "rice",
    "plantain",
    "fish",
    "burger",
    "soup",
    "spice",
];

const looksLikeMenuItem = (product) => {
    const name = String(product?.name || "").toLowerCase();
    return foodHints.some((hint) => name.includes(hint));
};

const imageForProduct = (product, index) => {
    if (product?.product_image) {
        if (
            product.product_image.startsWith("/") ||
            product.product_image.startsWith("http")
        ) {
            return product.product_image;
        }
        return `/storage/${product.product_image}`;
    }

    return featuredMenu[index % featuredMenu.length].image;
};

const categoryForProduct = (product, categories) => {
    const match = categories?.data?.find(
        (category) => Number(category.id) === Number(product.category_id)
    );
    if (match?.name) {
        return match.name.charAt(0).toUpperCase() + match.name.slice(1);
    }
    return product.category || "Suya";
};

const toCartProduct = (item) => ({
    id: item.id,
    name: item.name,
    description: item.short || item.description || "",
    price: Number(item.price),
    product_image: item.image || item.product_image,
    is_international: Boolean(item.is_international),
    variance: item.variance || null,
    category_id: item.category_id || null,
});

export const HomeComponent = ({ products = [], categories = {} }) => {
    const { cartItems, addItem, removeItem } = useCartStore();
    const [activeCategory, setActiveCategory] = useState("All");
    const [service, setService] = useState("Delivery");
    const [revealed, setRevealed] = useState({});

    const liveMenu = useMemo(() => {
        const usable = (products || []).filter(looksLikeMenuItem);
        if (!usable.length) {
            return featuredMenu;
        }

        return usable.map((product, index) => ({
            ...product,
            short:
                product.description ||
                "Fresh from the charcoal, packed and ready to go.",
            category: categoryForProduct(product, categories),
            image: imageForProduct(product, index),
            badge: index === 0 ? "Most wanted" : product.badge,
        }));
    }, [products, categories]);

    const categoriesForTabs = useMemo(() => {
        const unique = [
            "All",
            ...new Set(liveMenu.map((item) => item.category).filter(Boolean)),
        ];
        return unique.length > 1 ? unique : fallbackCategories;
    }, [liveMenu]);

    const visibleMenu = useMemo(
        () =>
            liveMenu.filter(
                (item) =>
                    activeCategory === "All" || item.category === activeCategory
            ),
        [activeCategory, liveMenu]
    );

    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    useEffect(() => {
        document.body.classList.add("suya-site-body");
        const stored = localStorage.getItem("orderType");
        if (stored === "collect") {
            setService("Collection");
        }
        return () => document.body.classList.remove("suya-site-body");
    }, []);

    useEffect(() => {
        const nodes = document.querySelectorAll("[data-home-reveal]");
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const markVisible = (node) => {
            const revealId = node.getAttribute("data-reveal-id");
            if (revealId) {
                setRevealed((current) =>
                    current[revealId] ? current : { ...current, [revealId]: true }
                );
                return;
            }
            node.classList.add("is-visible");
        };

        if (reduceMotion) {
            nodes.forEach(markVisible);
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        markVisible(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
        );

        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [visibleMenu, activeCategory]);

    const chooseService = (option) => {
        setService(option);
        localStorage.setItem(
            "orderType",
            option === "Collection" ? "collect" : "delivery"
        );
    };

    const isInBag = (id) =>
        cartItems.some((cartItem) => String(cartItem.id) === String(id));

    const toggleBag = (item) => {
        if (isInBag(item.id)) {
            removeItem(item.id);
            return;
        }
        addItem(toCartProduct(item));
    };

    return (
        <main className="suya-home suya-site">
            <SiteHeader />

            <section className="hero" id="top">
                <span className="pepper pepper-one" aria-hidden="true">
                    ✦
                </span>
                <span className="pepper pepper-two" aria-hidden="true">
                    ●
                </span>
                <span className="pepper pepper-three" aria-hidden="true">
                    ✦
                </span>
                <div className="hero-copy">
                    <p className="eyebrow">Strictly charcoal · Manchester</p>
                    <h1>
                        Naija fire.
                        <br />
                        <em>Packed to go.</em>
                    </h1>
                    <p className="intro">
                        Real suya, Lagos shawarma and proper Nigerian comfort
                        food—smoky, spicy and ready for the road.
                    </p>

                    <div className="service-picker" aria-label="Choose order type">
                        {["Delivery", "Collection"].map((option) => (
                            <button
                                type="button"
                                key={option}
                                className={service === option ? "active" : ""}
                                onClick={() => chooseService(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    <a className="primary-cta" href="#menu">
                        Start your {service.toLowerCase()} order <span>↗</span>
                    </a>
                    <small>Open Tue–Sun · 303 Chester Road</small>
                </div>

                <div
                    className="hero-food"
                    aria-label="A platter of Suya Republick grilled food"
                >
                    <div className="sunburst" aria-hidden="true" />
                    <div className="food-frame">
                        <img
                            src="/assets/republick-platter.jpg"
                            alt="Suya Republick platter with charcoal-grilled meats, rice and plantain"
                        />
                    </div>
                    <span className="food-sticker sticker-hot">
                        HOT
                        <br />
                        STUFF
                    </span>
                    <span className="food-sticker sticker-yaji">
                        YAJI
                        <br />
                        INSIDE
                    </span>
                </div>
            </section>

            <div className="ticker" aria-label="Brand features">
                <div>
                    CHARCOAL ONLY <span>✹</span> FRESH DAILY <span>✹</span>{" "}
                    PROPER NAIJA FLAVOUR <span>✹</span> PACKED TO GO{" "}
                    <span>✹</span>
                    CHARCOAL ONLY <span>✹</span> FRESH DAILY <span>✹</span>{" "}
                    PROPER NAIJA FLAVOUR <span>✹</span> PACKED TO GO{" "}
                    <span>✹</span>
                </div>
            </div>

            <section className="menu-section" id="menu">
                <div className="section-heading" data-home-reveal>
                    <div>
                        <p className="eyebrow dark">Straight from the grill</p>
                        <h2>
                            Pick your <em>favourite.</em>
                        </h2>
                    </div>
                    <p>
                        Short menu. Big flavour. Tap a category, choose your
                        food and add it straight to your bag.
                    </p>
                </div>

                <div
                    className="category-tabs"
                    role="tablist"
                    aria-label="Menu categories"
                    data-home-reveal
                >
                    {categoriesForTabs.map((category) => (
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === category}
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={
                                activeCategory === category ? "active" : ""
                            }
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="menu-grid">
                    {visibleMenu.map((item, index) => {
                        const selected = isInBag(item.id);
                        const revealId = String(item.id || item.name);

                        return (
                        <article
                            className={`menu-card card-${(index % 3) + 1} ${
                                revealed[revealId] ? "is-visible" : ""
                            } ${selected ? "is-added" : ""}`}
                            key={item.id || item.name}
                            data-home-reveal
                            data-reveal-id={revealId}
                            style={{ "--reveal-delay": `${index * 70}ms` }}
                        >
                            <div className="menu-photo">
                                {item.badge && (
                                    <span className="menu-badge">
                                        {item.badge}
                                    </span>
                                )}
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div className="menu-info">
                                <div>
                                    <h3>{item.name}</h3>
                                    <p>{item.short}</p>
                                </div>
                                <div className="menu-action">
                                    <strong>
                                        £{Number(item.price).toFixed(2)}
                                    </strong>
                                    <button
                                        type="button"
                                        className={selected ? "is-added" : ""}
                                        onClick={() => toggleBag(item)}
                                        aria-label={
                                            selected
                                                ? `Remove ${item.name} from bag`
                                                : `Add ${item.name} to bag`
                                        }
                                    >
                                        {selected ? (
                                            "Remove"
                                        ) : (
                                            <>
                                                Add <span>+</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </article>
                        );
                    })}
                </div>

                <Link className="full-menu-link" href="/menu" data-home-reveal>
                    See full menu & order <span>↗</span>
                </Link>
            </section>

            <section className="takeout-strip" data-home-reveal>
                <div className="takeout-copy">
                    <p className="eyebrow">The Republick takeaway</p>
                    <h2>
                        Good food
                        <br />
                        travels <em>well.</em>
                    </h2>
                    <p>
                        Hot off the charcoal, securely packed and ready for
                        collection or delivery around Manchester.
                    </p>
                    <Link href="/menu">
                        Order it hot <span>↗</span>
                    </Link>
                </div>
                <div className="takeout-visual">
                    <img
                        src="/assets/suya-hero.jpg"
                        alt="Charcoal-grilled suya ready for takeaway"
                    />
                    <span>
                        NO
                        <br />
                        DULL
                        <br />
                        BITES
                    </span>
                </div>
            </section>

            <SiteFooter />

            {cartCount > 0 && (
                <Link className="mobile-basket" href="/cart">
                    <span>
                        View bag · {cartCount}{" "}
                        {cartCount === 1 ? "item" : "items"}
                    </span>
                    <strong>Continue →</strong>
                </Link>
            )}
            <SitePopup />
        </main>
    );
};

export default HomeComponent;

import { Link } from "@inertiajs/react";

const SiteFooter = () => {
    return (
        <footer className="site-footer" id="visit">
            <img src="/assets/suya-republick-logo.png" alt="Suya Republick" />
            <div>
                <p className="footer-label">Find the fire</p>
                <h2>
                    303 Chester Road
                    <br />
                    Manchester M15 4EY
                </h2>
            </div>
            <div className="footer-actions">
                <a href="https://www.google.com/maps/search/?api=1&query=303+Chester+Road+Manchester+M15+4EY">
                    Directions ↗
                </a>
                <a href="tel:+447378837837">Call us ↗</a>
                <Link href="/contact">Talk to us ↗</Link>
            </div>
            <p className="copyright">© 2026 Suya Republick · Strictly charcoal</p>
        </footer>
    );
};

export default SiteFooter;

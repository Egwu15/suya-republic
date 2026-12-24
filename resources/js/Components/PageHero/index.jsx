import { Link } from "@inertiajs/react";

const PageHero = ({ eyebrow, title, accent, copy, actions = true }) => {
    return (
        <section className="page-hero">
            <p className="eyebrow">{eyebrow}</p>
            <h1>
                {title}
                {accent ? (
                    <>
                        <br />
                        <em>{accent}</em>
                    </>
                ) : null}
            </h1>
            {copy ? <p className="page-hero-copy">{copy}</p> : null}
            {actions ? (
                <div className="page-hero-actions">
                    <Link className="primary-cta" href="/order-online">
                        Order online <span>↗</span>
                    </Link>
                    <Link className="secondary-cta" href="/menu">
                        See the menu <span>↗</span>
                    </Link>
                </div>
            ) : null}
        </section>
    );
};

export default PageHero;

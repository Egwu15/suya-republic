import { useEffect } from "react";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import image1 from "../../../assets/img/suya/The-Suya-Experience.jpg";
import image2 from "../../../assets/img/suya/image.png";
import image3 from "../../../assets/img/suya/Roast-suya.png";
import image4 from "../../../assets/img/suya/Sharwama.png";

function About() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <SiteLayout>
            <PageHero
                eyebrow="Our brand"
                title="Taste of"
                accent="Africa."
                copy="We cure nostalgia with tasty suya, anywhere in Manchester."
            />
            <section className="page-shell">
                <div className="about-grid">
                    <div className="panel about-card">
                        <h2>Our Brand</h2>
                        <p className="section-lead">
                            We’re known in Manchester for Naija spicy suya,
                            charcoal flavour, and food that travels well.
                        </p>
                    </div>
                    <div className="about-card">
                        <img src={image1} alt="The Suya Republick experience" />
                    </div>
                </div>

                <div className="about-grid" style={{ marginTop: 28 }}>
                    <div className="panel about-card">
                        <h2>From Lagos to Manchester</h2>
                        <p>
                            The first Suya Republic started on the streets of
                            Lagos in 2018. We bring affordable, fresh-from-the-grill
                            African street food, made with natural spices and
                            recipes from home.
                        </p>
                        <img src={image2} alt="Suya Republick team" />
                    </div>
                    <div className="panel about-card">
                        <img src={image4} alt="Suya Republick shawarma" />
                        <h2>An experience</h2>
                        <p>
                            Street food keeps evolving. We take what already
                            works and bring the ambience of Africa to Manchester.
                        </p>
                        <h2>Our mission</h2>
                        <p>
                            Delicious, affordable meals and proper satisfaction,
                            served in a soul-reaching environment.
                        </p>
                    </div>
                </div>

                <div className="about-grid" style={{ marginTop: 28 }}>
                    <div className="about-card">
                        <img src={image3} alt="Roast suya" />
                    </div>
                    <div className="panel about-card">
                        <h2>Our vision</h2>
                        <p>
                            We cook for people in the diaspora who miss home:
                            suya, Lagos shawarma, asun, nyama choma and more.
                        </p>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}

export default About;

import { useEffect, useState } from "react";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import lambSuya from "../../../assets/img/suya/Lamb-Suya-3.jpg";

const Product = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const [productSpiceLevel, setProductSpiceLevel] = useState("mild");

    return (
        <SiteLayout>
            <PageHero
                eyebrow="From the grill"
                title="Lamb"
                accent="suya."
                copy="Served with onions, tomatoes, cucumber and Republick spice."
                actions={false}
            />
            <section className="page-shell">
                <div className="product-layout">
                    <img src={lambSuya} alt="Lamb suya" />
                    <div className="panel">
                        <h2>Lamb suya</h2>
                        <p>
                            <strong>£9.50</strong>
                        </p>
                        <p>
                            We serve the lamb suya with sliced red onions,
                            tomatoes, cucumber and the Republick suya spice mix.
                        </p>
                        <label htmlFor="spice">Spice level</label>
                        <select
                            id="spice"
                            value={productSpiceLevel}
                            onChange={(e) =>
                                setProductSpiceLevel(e.target.value)
                            }
                        >
                            <option value="mild">Mild</option>
                            <option value="spicy">Spicy</option>
                            <option value="very spicy">Very spicy</option>
                        </select>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Product;

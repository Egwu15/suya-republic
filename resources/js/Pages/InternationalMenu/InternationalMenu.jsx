import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import SpiceShowcase from "./SpiceShowcase";

const InternationalMenu = ({ products = [] }) => {
    return (
        <SiteLayout>
            <PageHero
                eyebrow="Packed for the road"
                title="Spice"
                accent="treats."
                copy="Take the Republick yaji home. Same fire, ready for your own grill."
            />
            <SpiceShowcase products={products} />
        </SiteLayout>
    );
};

export default InternationalMenu;

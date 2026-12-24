import { useEffect } from "react";
import { useForm } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SiteLayout from "@/Layouts/SiteLayout";
import PageHero from "@/Components/PageHero";
import MapAndHotlines from "@/Components/GoogleMap/GoogleMap";
import ContactForm from "./ContactForm";

function Contact() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { data, setData, post, processing, reset } = useForm({
        full_name: "",
        email: "",
        subject: "",
        message: "",
    });

    function handleSubmit(e) {
        e.preventDefault();
        post("/submitContact", {
            data: data,
            onError: () => {
                toast.error("An error occurred. Please try again.");
            },
            onSuccess() {
                reset();
                toast.success(
                    "Message sent successfully! We will get back to you soon."
                );
            },
        });
    }

    return (
        <SiteLayout>
            <ToastContainer />
            <PageHero
                eyebrow="Talk to us"
                title="Say"
                accent="hello."
                copy="Questions, catering, or a spice run. Send a message, call, or visit Chester Road."
            />
            <section className="page-shell">
                <div className="contact-grid">
                    <div className="panel">
                        <p className="eyebrow">Have questions?</p>
                        <h2 className="section-title">
                            Send a <em>message.</em>
                        </h2>
                        <ContactForm
                            data={data}
                            setData={setData}
                            processing={processing}
                            handleSubmit={handleSubmit}
                        />
                    </div>
                    <div className="panel">
                        <h3>Opening hours</h3>
                        <p>Tuesday to Sunday · 4:00 PM to 11:00 PM</p>
                        <p>Monday · Closed</p>
                        <h3>Location</h3>
                        <p>303 Chester Rd, Manchester M15 4EY</p>
                        <h3>Contact</h3>
                        <p>07378 837837</p>
                        <p>01616 980898</p>
                    </div>
                </div>
                <div className="map-frame" style={{ marginTop: 28 }}>
                    <MapAndHotlines />
                </div>
            </section>
        </SiteLayout>
    );
}

export default Contact;

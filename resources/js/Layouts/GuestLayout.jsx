import SiteLayout from "@/Layouts/SiteLayout";

export default function Guest({ children }) {
    return (
        <SiteLayout>
            <section className="page-shell">
                <div className="panel" style={{ maxWidth: 520, margin: "0 auto" }}>
                    {children}
                </div>
            </section>
        </SiteLayout>
    );
}

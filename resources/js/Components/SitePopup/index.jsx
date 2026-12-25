import { useEffect, useMemo, useState } from "react";
import { Link, usePage } from "@inertiajs/react";

const hideKey = (popup) =>
    `suya_popup_hide_${popup.id}_${popup.updated_at || "v1"}`;
const visitKey = (popup) => `suya_popup_visit_${popup.id}`;

const readFlag = (storage, key) => {
    try {
        return Boolean(storage.getItem(key));
    } catch {
        return false;
    }
};

const writeFlag = (storage, key) => {
    try {
        storage.setItem(key, new Date().toISOString());
    } catch {
        /* ignore */
    }
};

const delayMs = (popup) => {
    const seconds = Number(popup?.delay_seconds);
    return Math.max(0, (Number.isFinite(seconds) ? seconds : 2) * 1000);
};

const SitePopup = () => {
    const { props, url } = usePage();
    const path = (url || "/").split("?")[0];
    const popups = Array.isArray(props.sitePopups) ? props.sitePopups : [];

    const eligible = useMemo(
        () =>
            popups.filter((popup) => {
                if (!popup?.id) return false;
                if (popup.display_scope === "home" && path !== "/") return false;
                if (readFlag(localStorage, hideKey(popup))) return false;
                if (readFlag(sessionStorage, visitKey(popup))) return false;
                return true;
            }),
        [popups, path]
    );

    const [closedVisit, setClosedVisit] = useState({});
    const [ready, setReady] = useState(false);
    const [open, setOpen] = useState(false);

    const item = eligible.find((popup) => !closedVisit[popup.id]) || null;

    useEffect(() => {
        setClosedVisit({});
        setReady(false);
        setOpen(false);
        if (!eligible.length) return undefined;
        const timer = window.setTimeout(() => setReady(true), delayMs(eligible[0]));
        return () => window.clearTimeout(timer);
    }, [path, eligible.map((popup) => popup.id).join(",")]);

    useEffect(() => {
        if (!ready || !item) {
            setOpen(false);
            return undefined;
        }
        const timer = window.setTimeout(() => setOpen(true), 80);
        return () => window.clearTimeout(timer);
    }, [ready, item?.id]);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => {
            if (event.key === "Escape") dismissForVisit();
        };
        document.addEventListener("keydown", onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previous;
        };
    }, [open, item?.id]);

    const dismissForVisit = () => {
        if (!item) return;
        writeFlag(sessionStorage, visitKey(item));
        setOpen(false);
        setClosedVisit((current) => ({ ...current, [item.id]: true }));
    };

    const hideForever = () => {
        if (!item) return;
        writeFlag(localStorage, hideKey(item));
        dismissForVisit();
    };

    const onClose = () => {
        if (item?.popup_mode === "once") {
            hideForever();
            return;
        }
        dismissForVisit();
    };

    if (!item || !open) return null;

    const link = (item.link_url || "").trim();
    const isInternal = link.startsWith("/");
    const showCaption = Boolean((item.body || "").trim()) || !item.image;

    return (
        <div className="suya-popup" role="presentation">
            <button
                type="button"
                className="suya-popup-backdrop"
                aria-label="Close notification"
                onClick={onClose}
            />
            <div
                className={`suya-popup-dialog ${item.image ? "has-image" : ""}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="suya-popup-title"
            >
                <button
                    type="button"
                    className="suya-popup-close"
                    aria-label="Close notification"
                    onClick={onClose}
                >
                    ×
                </button>

                {item.image ? (
                    <div className="suya-popup-image">
                        <img src={item.image} alt={item.image_alt || item.title} />
                    </div>
                ) : null}

                <div className="suya-popup-copy">
                    <h2 id="suya-popup-title" className={showCaption ? "" : "sr-only"}>
                        {item.title}
                    </h2>
                    {item.body ? <p>{item.body}</p> : null}

                    <div className="suya-popup-actions">
                        {link ? (
                            isInternal ? (
                                <Link
                                    className="site-btn"
                                    href={link}
                                    onClick={dismissForVisit}
                                >
                                    {item.link_text || "Learn more"}
                                </Link>
                            ) : (
                                <a
                                    className="site-btn"
                                    href={link}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={dismissForVisit}
                                >
                                    {item.link_text || "Learn more"}
                                </a>
                            )
                        ) : null}
                        <button
                            type="button"
                            className="secondary-cta"
                            onClick={onClose}
                        >
                            Close
                        </button>
                        <button
                            type="button"
                            className="suya-popup-hide"
                            onClick={hideForever}
                        >
                            Don't show again
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SitePopup;

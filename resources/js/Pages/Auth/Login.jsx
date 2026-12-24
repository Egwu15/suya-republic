import { useState } from "react";
import { Link, router, useForm } from "@inertiajs/react";
import { Eye, EyeOff } from "lucide-react";
import useStore from "@/store/Store";
import useCartStore from "@/store/Store";
import InputError from "@/Components/InputError";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SiteLayout from "@/Layouts/SiteLayout";

const Login = () => {
    const { cartItems } = useCartStore();
    const [showPassword, setShowPassword] = useState(false);
    const { setGuest, saveGuestToLocalStorage } = useStore();

    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
            onSuccess: () => {
                setTimeout(() => {
                    router.visit("/checkout");
                }, 100);
            },
        });
    };

    const handleGuestSubmit = () => {
        setGuest({
            email: "guest-email",
            name: "guest-name",
        });
        saveGuestToLocalStorage();
        window.location.href = "/checkout";
    };

    return (
        <SiteLayout>
            <ToastContainer />
            <section className="page-shell">
                <div className="auth-layout">
                    <div className="auth-panel">
                        <p className="eyebrow">Welcome back</p>
                        <h1 className="section-title">
                            Log <em>in.</em>
                        </h1>
                        <form className="auth-form" onSubmit={submit}>
                            <div className="auth-field">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="Enter your email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    required
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="auth-field">
                                <label htmlFor="password">Password</label>
                                <div className="password-field">
                                    <input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        id="password"
                                        name="password"
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
                                        }
                                        aria-pressed={showPassword}
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword ? (
                                            <EyeOff size={20} strokeWidth={2.4} />
                                        ) : (
                                            <Eye size={20} strokeWidth={2.4} />
                                        )}
                                    </button>
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <div className="auth-form-meta">
                                <label className="remember-me" htmlFor="remember">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData(
                                                "remember",
                                                e.target.checked
                                            )
                                        }
                                    />
                                    <span>Remember me</span>
                                </label>
                                <Link href="/forgot-password">
                                    Forgot password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                className="site-btn"
                                disabled={processing}
                            >
                                {processing ? "Logging in…" : "Log in"}
                            </button>
                        </form>
                        {cartItems.length > 0 && (
                            <button
                                type="button"
                                className="secondary-cta auth-guest-btn"
                                disabled={processing}
                                onClick={handleGuestSubmit}
                            >
                                Continue as guest
                            </button>
                        )}
                        <p className="auth-switch">
                            New to Suya?{" "}
                            <Link href="/signup">Create an account</Link>
                        </p>
                    </div>
                    <div className="auth-visual">
                        <p className="eyebrow">Strictly charcoal</p>
                        <h2>
                            Naija fire.
                            <br />
                            Packed to go.
                        </h2>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Login;

import { useState } from "react";
import { Link, useForm } from "@inertiajs/react";
import { Eye, EyeOff } from "lucide-react";
import InputError from "@/Components/InputError";
import SiteLayout from "@/Layouts/SiteLayout";
import useCartStore from "@/store/Store";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { cartItems } = useCartStore();
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <SiteLayout>
            <section className="page-shell">
                <div className="auth-layout">
                    <div className="auth-panel">
                        <p className="eyebrow">Join the queue</p>
                        <h1 className="section-title">
                            Create <em>account.</em>
                        </h1>
                        <form className="auth-form" onSubmit={submit}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                placeholder="Enter your email"
                            />
                            <InputError message={errors.email} />

                            <label htmlFor="password">Password</label>
                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    autoComplete="new-password"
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

                            <label htmlFor="firstName">First name</label>
                            <input
                                type="text"
                                id="firstName"
                                placeholder="Enter your first name"
                                value={data.first_name}
                                onChange={(e) =>
                                    setData("first_name", e.target.value)
                                }
                            />
                            <InputError message={errors.first_name} />

                            <label htmlFor="lastName">Last name</label>
                            <input
                                type="text"
                                id="lastName"
                                placeholder="Enter your last name"
                                value={data.last_name}
                                onChange={(e) =>
                                    setData("last_name", e.target.value)
                                }
                            />
                            <InputError message={errors.last_name} />

                            <button
                                type="submit"
                                className="site-btn"
                                disabled={processing}
                            >
                                Create your account
                            </button>
                        </form>
                        {cartItems.length > 0 && (
                            <p style={{ marginTop: 12 }}>
                                You can also continue from checkout as a guest.
                            </p>
                        )}
                        <p style={{ marginTop: 16 }}>
                            Already have one? <Link href="/login">Log in</Link>
                        </p>
                    </div>
                    <div className="auth-visual">
                        <p className="eyebrow">Strictly charcoal</p>
                        <h2>
                            Good food
                            <br />
                            travels well.
                        </h2>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Register;

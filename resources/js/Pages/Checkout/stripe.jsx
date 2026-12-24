import { Head } from '@inertiajs/react';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React, { useState } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import PageHero from '@/Components/PageHero';

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: route('payment.stripe.callback'),
            },
        });

        if (error) {
            setMessage(error.message ?? 'An unexpected error occurred');
        }

        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-md rounded border bg-white p-4 shadow">
            <PaymentElement />
            {message && <div className="mt-2 text-danger">{message}</div>}
            <button type="submit" disabled={loading || !stripe || !elements} className="mt-4 w-100 btn btn-danger">
                {loading ? 'Processing...' : 'Pay Now'}
            </button>
            <p className="text-center mt-2">Powered by Stripe</p>
        </form>
    );
};

const StripePage = ({ clientSecret, publicKey }) => {
    const stripePromise = loadStripe(publicKey);
    const options = { clientSecret };

    return (
        <SiteLayout showBasket={false}>
            <Head title="Stripe Payment" />
            <PageHero
                eyebrow="Payment"
                title="Pay"
                accent="now."
                copy="Complete the payment to lock in your order."
                actions={false}
            />
            <section className="page-shell">
                <div className="panel" style={{ maxWidth: 560, margin: "0 auto" }}>
                    {clientSecret ? (
                        <Elements stripe={stripePromise} options={options}>
                            <CheckoutForm />
                        </Elements>
                    ) : (
                        <p>Missing payment details.</p>
                    )}
                </div>
            </section>
        </SiteLayout>
    );
};

export default StripePage;

import Loader from "@/Components/Loader/Loader";

const ContactForm = ({ data, setData, processing, handleSubmit }) => {
    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="full_name">Your name</label>
            <input
                id="full_name"
                type="text"
                placeholder="Enter your name"
                value={data.full_name}
                onChange={(e) => setData("full_name", e.target.value)}
                required
            />

            <label htmlFor="email">Email address</label>
            <input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                required
            />

            <label htmlFor="subject">Subject</label>
            <input
                id="subject"
                type="text"
                placeholder="Subject of the message"
                value={data.subject}
                onChange={(e) => setData("subject", e.target.value)}
                required
            />

            <label htmlFor="message">Your message</label>
            <textarea
                id="message"
                rows="6"
                placeholder="Enter your message here..."
                value={data.message}
                onChange={(e) => setData("message", e.target.value)}
            />

            {processing ? (
                <Loader />
            ) : (
                <button type="submit" className="site-btn">
                    Send a message
                </button>
            )}
        </form>
    );
};

export default ContactForm;

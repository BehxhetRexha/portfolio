import { useForm, ValidationError } from "@formspree/react";
import "./Footer.css";

const ContactForm = () => {
  const [state, handleSubmit] = useForm("xvgzjyaz");

  return (
    <div className="contact-container">
      <div id="contact" className="text">
        <h2>Let's Connect</h2>
        <p>
          I'd love to hear from you. Feel free to reach out via email:{" "}
          <a href="mailto:Behxhetrexha66@gmail.com">Behxhetrexha66@gmail.com</a>
        </p>
      </div>
      {state.succeeded ? (
        <p className="success-message">
          Thank you! Your message has been sent.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            required
            placeholder="Enter your name"
          />
          <ValidationError prefix="Name" field="name" errors={state.errors} />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            placeholder="Enter your email"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            name="subject"
            required
            placeholder="Enter the subject"
          />
          <ValidationError
            prefix="Subject"
            field="subject"
            errors={state.errors}
          />

          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            required
            placeholder="Type your message here..."
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />

          <button type="submit" disabled={state.submitting}>
            Send
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;

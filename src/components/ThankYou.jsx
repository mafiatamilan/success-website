import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";

export default function ThankYou() {
  useReveal();

  return (
    <div className="thankyou">
        <div className="tk-container">
          <div className="tk-check">✓</div>
          <h1 className="tk-title">Thank You!</h1>
          <p className="tk-message">
            Your enquiry has been received.
            <br />
            We will contact you shortly.
          </p>
          <Link to="/" className="tk-button">
            Back to Home
          </Link>
        </div>
    </div>
  );
}

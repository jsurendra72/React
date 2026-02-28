import './Contact.css';
import Navbar from '../Navbar/Navbar';

function Contact() {
  return (
    <>
    <Navbar/>
      <div className="contact-hero">
        <h2>Contact <span className="highlight">KSRM College of Engineering</span></h2>
        <p className="tagline">we're here to help you connect with us!</p>
      </div>

      <div className="contact-container">
        <div className="contact-card">
          <h3> Email</h3>
          <p>info@ksrmce.ac.in</p>
        </div>

        <div className="contact-card">
          <h3> Phone</h3>
          <p>+91 98335 09794</p>
        </div>

        <div className="contact-card">
          <h3> Address</h3>
          <p>Kadapa, Andhra Pradesh, India</p>
        </div>
      </div>
    </>
  );
}

export default Contact;

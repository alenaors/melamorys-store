import { FaEnvelope, FaPhoneAlt, FaInstagram } from "react-icons/fa";

export default function ContactsPage() {
  return (
    <div>
    <div className="contactsContainer">
      <h2>Contact Me</h2>
      <p className="contactsIntro">
        I’d love to hear from you! Whether you have questions about my handmade décor, 
        custom orders, or collaborations — feel free to reach out anytime.
      </p>

      <div className="contactInfo">
        <div className="contactItem">
          <FaEnvelope className="contactIcon" />
          <a href="mailto:melamori.crafts@gmail.com">melamori.crafts@gmail.com</a>
        </div>

        <div className="contactItem">
          <FaPhoneAlt className="contactIcon" />
          <a href="tel:+1234567890">+1 (234) 567-890</a>
        </div>

        <div className="contactItem">
          <FaInstagram className="contactIcon" />
          <a href="https://www.instagram.com/melamoris.corner" target="_blank" rel="noopener noreferrer">
            @melamoris.corner
          </a>
        </div>
      </div>
     
    </div>
    <div className="line"></div>
    <div className="lineTwo"></div>
    <div className="lineThree"></div>
    </div>
  );
}
import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ packageDetails, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e) => {
    setIsSubmitting(true);
    
    // Let the form submit to Formspree naturally
    // Formspree will handle the submission and redirect
  };

  return (
    <div className="contact-form-overlay">
      <div className="contact-form-modal">
        <button className="close-button" onClick={onClose}>×</button>
        
        <h3>Request PayPal Invoice</h3>
        <div className="package-summary">
          <h4>{packageDetails.name}</h4>
          <p className="price">€{packageDetails.price}</p>
          <p>{packageDetails.description}</p>
        </div>

        <form 
          action="https://formspree.io/f/mqadkqnv" 
          method="POST" 
          onSubmit={handleFormSubmit}
        >
          {/* Add hidden fields for package details */}
          <input type="hidden" name="package_name" value={packageDetails.name} />
          <input type="hidden" name="package_price" value={packageDetails.price} />
          <input type="hidden" name="package_description" value={packageDetails.description} />
          
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Main Subject *</label>
            <select
              id="subject"
              name="subject"
              required
            >
              <option value="">Select a subject</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Business Management">Business Management</option>
              <option value="History">History</option>
              <option value="English">English</option>
              <option value="Arabic">Arabic</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Additional Information</label>
            <textarea
              id="message"
              name="message"
              rows="3"
              placeholder="Any specific topics you'd like to focus on, preferred schedule, etc."
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Request Invoice'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
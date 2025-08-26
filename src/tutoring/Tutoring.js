import React, { useState } from "react";
import { Helmet } from "react-helmet";
import "./Tutoring.css";
import ContactForm from "./ContactForm";

function Tutoring() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);

  const lessonPackages = [
    {
      id: 'beginner',
      name: 'Beginner Package',
      price: 100,
      description: '2 private lessons (€50/hour)',
      originalPrice: 100,
      savings: null
    },
    {
      id: 'starter',
      name: 'Starter Package',
      price: 225,
      description: '5 private lessons (€45/hour)',
      originalPrice: 250,
      savings: 'Save €25'
    },
    {
      id: 'standard',
      name: 'Standard Package',
      price: 400,
      description: '10 private lessons (€40/hour)',
      originalPrice: 500,
      savings: 'Save €100'
    },
    {
      id: 'premium',
      name: 'Premium Package',
      price: 700,
      description: '20 private lessons (€35/hour)',
      originalPrice: 1000,
      savings: 'Save €300'
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      subject: "Mathematics AA HL",
      text: "Yazan helped me understand calculus concepts that I had been struggling with for months. His problem-solving approach made everything click!",
      rating: 5
    },
    {
      name: "Ahmed K.",
      subject: "Physics SL",
      text: "Excellent tutor! Yazan breaks down complex physics problems into manageable steps. My grades improved significantly after just a few sessions.",
      rating: 5
    },
    {
      name: "Emma L.",
      subject: "Business Management HL",
      text: "Yazan's business tutoring sessions were incredibly helpful. He has a unique way of connecting theory to real-world applications. I wish we had more sessions, he didn't have enough time.",
      rating: 4
    },
    {
      name: "Omar R.",
      subject: "Arabic B SL",
      text: "As a native speaker, Yazan's Arabic tutoring was exceptional. He helped me improve both my written and spoken Arabic skills.",
      rating: 5
    },
    {
      name: "Lisa T.",
      subject: "English Lang/Lit SL",
      text: "Yazan's analytical approach to English literature helped me develop stronger critical thinking skills. Highly recommended!",
      rating: 5
    },
    {
      name: "David P.",
      subject: "Computer Science SL",
      text: "Yazan's CS tutoring was fantastic. He explained programming concepts clearly and helped me build a strong foundation.",
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  const handlePackageSelection = (packageId) => {
    const selected = lessonPackages.find(pkg => pkg.id === packageId);
    setSelectedPackage(selected);
    setShowContactForm(true);
  };

  const handleFormSubmit = async (formData, packageDetails) => {
    // This will send the form data to your email
    // You can use EmailJS, Formspree, or similar services
    console.log('Form submitted:', { formData, packageDetails });
    
    // For now, we'll just simulate sending an email
    // In production, you'd integrate with an email service
    return new Promise((resolve) => {
      setTimeout(resolve, 1000); // Simulate API call
    });
  };

  const handleCloseForm = () => {
    setShowContactForm(false);
    setSelectedPackage(null);
  };

  return (
    <div className="tutoring-container">
      <Helmet>
        <title>IB & General Tutoring | Yazan Mash'Al</title>
        <meta name="description" content="Personalized tutoring in Math, Physics, Business, History, English, and Arabic by Yazan Mash'Al (BSc Mathematics & CS, MSc Applied Math). 3+ years experience. Problem-solving focused." />
        <meta name="keywords" content="IB Tutoring, Tutoring, Mathematics, Physics, Business, History, English, Arabic, Yazan Mash'Al, Problem Solving, Improve grade" />
        <link rel="canonical" href="https://yazanmashal.com/tutoring" />
      </Helmet>
      <h1>Tutoring by Yazan Mash'Al</h1>
      <p>Hi! I offer online and in-person (Delft) tutoring sessions. I scored a 7 in all my subjects, resulting in a total score of 44. I have 3+ years of experience helping students excel in a variety of subjects, and I can help you reach your academic goals.</p>
      <section>
        <h3>About me</h3>
        <p>I am currently pursuing an MSc in Applied Mathematics at TU Delft (2024-2026). I hold a BSc in Mathematics & Computer Science from the University of Twente (2021-2024). Since graduating highschool, I have tutored students in all the subjects I studied at both HL and SL levels: Mathematics, Physics, Business, History, English, Arabic, and Computer Science.</p>
      </section>
      <section>
        <h3>My teaching style</h3>
        <p>I emphasize problem-solving and solving past-paper questions. My philosophy is that if you can solve exam questions, and feel confident about your answers, you will do well in your exams. Each session is tailored to the student's needs, focusing on breaking down complex concepts and encouraging students to solve problems independently, while providing support and guidance as needed.</p>
        <p>Private lessons are at 50€ per hour. You can also book a 1-hour group session for 20€ per student. Book your trial lesson <a href="https://calendly.com/yazanmashal03/30min" target="_blank">here</a>.</p>
      </section>
      <section>
      
      <section className="packages-section">
        <h3>Choose Your Lesson Package</h3>
        <div className="packages-container">
          {lessonPackages.map((pkg) => (
            <div key={pkg.id} className="package-card">
              {pkg.savings && <div className="savings-badge">{pkg.savings}</div>}
              <h4>{pkg.name}</h4>
              <div className="price-container">
                <span className="current-price">€{pkg.price}</span>
                {pkg.originalPrice > pkg.price && (
                  <span className="original-price">€{pkg.originalPrice}</span>
                )}
              </div>
              <p className="package-description">{pkg.description}</p>
              <button 
                className="book-button"
                onClick={() => handlePackageSelection(pkg.id)}
              >
                {pkg.id === 'group' ? 'Book Session' : 'Purchase Package'}
              </button>
            </div>
          ))}
        </div>
      </section>

        <h3>Contact me if you have any questions</h3>
        <p>Email: <a href="mailto:info@yazanmashal.com">info@yazanmashal.com</a></p>
      </section>

      <section className="testimonials-section">
        <h3>What my students say</h3>
        <div className="testimonials-container">
          <div className="testimonials-scroll">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-stars">{renderStars(testimonial.rating)}</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span className="testimonial-subject">{testimonial.subject}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showContactForm && (
        <ContactForm
          packageDetails={selectedPackage}
          onClose={handleCloseForm}
          onSubmit={handleFormSubmit}
        />
      )}

    </div>
  );
}

export default Tutoring;

// src/components/Contact/Contact.js
import React, { useRef, useState } from 'react';
import { MdEmail } from "react-icons/md";
import { RiWhatsappFill } from "react-icons/ri";
import { AiFillLinkedin } from "react-icons/ai";
import './contact.css';
import { init, sendForm } from '@emailjs/browser';

init(process.env.REACT_APP_EMAILJS_USER_ID); // initialize once (safe if using env vars)

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const userId = process.env.REACT_APP_EMAILJS_USER_ID;

    if (!serviceId || !templateId || !userId) {
      alert('Email service not configured. Check env variables.');
      console.error('Missing EmailJS env vars:', { serviceId, templateId, userId });
      setSending(false);
      return;
    }

    // sendForm returns a Promise
    sendForm(serviceId, templateId, form.current, userId)
      .then((result) => {
        console.log('EmailJS result:', result.text || result.status);
        alert('Message sent successfully! Thank you.');
        form.current.reset(); // clear form
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        alert('Failed to send message. Please try again or contact via email directly.');
      })
      .finally(() => setSending(false));
  };

  return (
    <section id="contact">
      <h5>Get in touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <div className="contact__options">
          <article className='contact__option'>
            <MdEmail className='contact__option-icon' />
            <h4>Email</h4>
            <h5>viswabaddala@gmail.com</h5>
            <a href='mailto:viswabaddala@gmail.com' target="_blank" rel="noopener noreferrer">Send A Message</a>
          </article>

          <article className='contact__option'>
            <AiFillLinkedin className='contact__option-icon' />
            <h4>LinkedIn</h4>
            <h5>Viswa Baddala</h5>
            <a href='https://www.linkedin.com/in/viswanand-baddala-1a382a217/' target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
          </article>

          <article className='contact__option'>
            <RiWhatsappFill className='contact__option-icon' />
            <h4>WhatsApp</h4>
            <h5>+6374853151</h5>
            <a href='https://api.whatsapp.com/send?phone=6374853151' target="_blank" rel="noopener noreferrer">Send A Message</a>
          </article>
        </div>

        <form ref={form} onSubmit={sendEmail}>
          {/* Ensure names match template variables in EmailJS */}
          <input type="text" name="name" placeholder='Your Full Name' required />
          <input type="email" name="email" placeholder='Your Email' required />
          <textarea name="message" rows="7" placeholder='Your Message' required></textarea>

          <button type='submit' className='btn btn-primary' disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

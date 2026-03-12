
// import React, { useState } from 'react';
// import emailjs from '@emailjs/browser';
// import './Contact.css';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: '',
//   });

//   const [status, setStatus] = useState(''); // 'sending' | 'success' | 'error'

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setStatus('sending');

//     // 👇 Replace these with your actual EmailJS credentials
//     emailjs.send(
//       'service_13p9ktc',       // from EmailJS dashboard → Email Services
//       'template_sq5aggh',      // from EmailJS dashboard → Email Templates
//       {
//         from_name:    formData.name,
//         from_email:   formData.email,
//         phone:        formData.phone,
//         message:      formData.message,
//       },
//       'nluOJ25vztl22gpnw'        // from EmailJS dashboard → Account → Public Key
//     )
//     .then(() => {
//       setStatus('success');
//       setFormData({ name: '', email: '', phone: '', message: '' });
//     })
//     .catch(() => {
//       setStatus('error');
//     });
//   };

//   return (
//     <section className="contact-section">
//       <div className="contact-inner">

//         {/* Left — info */}
//         <div className="contact-info">
//           <span className="contact-label">Get in touch</span>
//           <h2 className="contact-title">Let's <em>Work</em><br />Together</h2>
//           <p className="contact-sub">
//             Have a project in mind or just want to say hello?
//             Fill out the form and I'll get back to you as soon as possible.
//           </p>

//           <div className="contact-details">
//             <div className="contact-detail-item">
//               <span className="detail-icon">✉</span>
//               <span>your@email.com</span>
//             </div>
//             <div className="contact-detail-item">
//               <span className="detail-icon">📞</span>
//               <span>+91 00000 00000</span>
//             </div>
//             <div className="contact-detail-item">
//               <span className="detail-icon">📍</span>
//               <span>Tamil Nadu, India</span>
//             </div>
//           </div>
//         </div>

//         {/* Right — form */}
//         <form className="contact-form" onSubmit={handleSubmit}>
//           <div className="form-row">
//             <div className="form-group">
//               <label>Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Your name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label>Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="your@email.com"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="form-group">
//             <label>Phone</label>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="+91 00000 00000"
//               value={formData.phone}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>Message</label>
//             <textarea
//               name="message"
//               placeholder="Tell me about your project..."
//               rows={5}
//               value={formData.message}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className={`submit-btn ${status === 'sending' ? 'sending' : ''}`}
//             disabled={status === 'sending'}
//           >
//             {status === 'sending' ? 'Sending...' : 'Send Message ↗'}
//           </button>

//           {status === 'success' && (
//             <p className="form-status success">✓ Message sent! I'll get back to you soon.</p>
//           )}
//           {status === 'error' && (
//             <p className="form-status error">✗ Something went wrong. Please try again.</p>
//           )}
//         </form>

//       </div>
//     </section>
//   );
// };

// export default Contact;
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.send(
      'service_13p9ktc',
      'template_sq5aggh',
      { from_name: formData.name, from_email: formData.email, phone: formData.phone, message: formData.message },
      'nluOJ25vztl22gpnw'
    )
    .then(() => { setStatus('success'); setFormData({ name: '', email: '', phone: '', message: '' }); })
    .catch(() => setStatus('error'));
  };

  return (
    <section className="cs">
      <div id='contact' className="cs-watermark">Contact</div>

      <div className="cs-inner">
        {/* Left — info */}
        <div className="cs-left">
          <div>
            <p className="cs-eyebrow">Get in touch</p>
            <h2 className="cs-heading">Let's <em>Work</em><br />Together</h2>
            <p className="cs-sub">
              Have a project in mind or just want to say hello?
              Fill out the form and I'll get back to you as soon as possible.
            </p>
          </div>

          <div className="cs-details">
            <div className="cs-detail">
              <span className="cs-detail-dot" />
              <span>your@email.com</span>
            </div>
            <div className="cs-detail">
              <span className="cs-detail-dot" />
              <span>+91 00000 00000</span>
            </div>
            <div className="cs-detail">
              <span className="cs-detail-dot" />
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="cs-right">
          <p className="cs-form-title">Send a message</p>

          <form className="cs-form" onSubmit={handleSubmit}>
            <div className="cs-row">
              <div className="cs-field">
                <label>Name</label>
                <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="cs-field">
                <label>Email</label>
                <input type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="cs-field">
              <label>Phone</label>
              <input type="tel" name="phone" placeholder="+91 00000 00000" value={formData.phone} onChange={handleChange} />
            </div>

            <div className="cs-field">
              <label>Message</label>
              <textarea name="message" placeholder="Tell me about your project..." rows={4} value={formData.message} onChange={handleChange} required />
            </div>

            <div className="cs-submit">
              <button type="submit" className="cs-btn" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                <span className="cs-arrow">↗</span>
              </button>

              {status === 'success' && <p className="cs-status success">✓ Message sent!</p>}
              {status === 'error' && <p className="cs-status error">✗ Something went wrong.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
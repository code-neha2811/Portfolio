function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="section-title">Contact & Professional Links</h2>
        <div className="contact-grid">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-box">
            <span className="icon">in</span>
            <h3>LinkedIn</h3>
            <p>Professional Network</p>
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-box">
            <span className="icon">NR</span>
            <h3>GitHub</h3>
            <p>Technical Projects</p>
          </a>
          <a href="mailto:neharaut2811@gmail.com" className="contact-box">
            <span className="icon">@</span>
            <h3>Email</h3>
            <p>neharaut2811@gmail.com</p>
          </a>
        </div>
      </div>
    </section>
  );
}
export default Contact;
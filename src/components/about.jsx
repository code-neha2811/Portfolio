function About() {
  return (
    <section className="about" id="about">
      <div className="about-text">
        <h2>About Me</h2>
        <p>
          I am a Full Stack Developer with a passion for creating 
          interactive and responsive web applications. I love turning 
          complex problems into simple, beautiful designs.
        </p>
        <a 
          href="/cv1.pdf" 
          download="Neha_Raut_CV.pdf" 
          className="cv-button"
          style={{ textDecoration: 'none', display: 'inline-block' }}
        >
          Download CV
        </a>
       
      </div>
    </section>
  );
}
export default About;
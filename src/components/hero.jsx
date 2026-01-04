
import myProfile from '../assets/profile.png';

function Hero() {
    return (
        <section className="hero-section">
            {/* The Transparent Watermark Image */}
            <img src={myProfile} className="ombre-watermark" alt="background" />
            
            <div className="hero-content">
                <h1>Hi, I am <span className="name-highlight">Neha Raut</span></h1>
                <p>Full Stack Developer</p>
            </div>
        </section>
    );
}

export default Hero;
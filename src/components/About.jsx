import "../styles/about.css";
import aboutLogo from "../assets/images/aboutLogo.jpg";

function About() {
  const features = [
    "Genuine Parts",
    "Fast Delivery",
    "Expert Mechanics"
  ];

  return (
    <section className="about" id="about">

      <div className="about-image">
        <img src={aboutLogo} alt="Herath Motors Logo" />
      </div>

      <div className="about-content">

        <h2>About Us</h2>

        <p>
          We are a leading company providing genuine spare parts
          for all major vehicle brands as well as reliable repair services.
        </p>

        <ul className="features">
          {features.map((feature) => (
            <li key={feature} className="feature-item">
              <span className="check">✅</span>
              {feature}
            </li>
          ))}
        </ul>
        <button className="cta-btn">
    Contact Us
</button>

      </div>

    </section>
  );
}

export default About;
import "../styles/hero.css";
import heroImage from "../assets/images/hero.jpg";

function Hero() {
    return (
        <section
            className="hero"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="hero-content">

                <span className="hero-subtitle">
                    HIGH QUALITY AUTO PARTS
                </span>

                <h1>
                    Find The Perfect Parts For Your Vehicle
                </h1>

                <p>
                    Premium quality auto parts with fast delivery and trusted brands.
                    Everything you need to keep your vehicle running perfectly.
                </p>
                <div className="hero-features">
    <span>✔ Genuine Parts</span>
    <span>✔ Fast Delivery</span>
    <span>✔ Expert Mechanics</span>
</div>

                <div className="hero-buttons">
                    <button className="primary-btn">
                        Shop Now
                    </button>

                    <button className="secondary-btn">
                        View Deals
                    </button>
                </div>

            </div>
        </section>
    );
}

export default Hero;
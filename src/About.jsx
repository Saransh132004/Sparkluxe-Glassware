import React from 'react';
import './style4.css'; // Import your CSS files
function AboutUs() {
    return (
        <div className="bg">
        
            <section className="hero">
                <div className="heading">
                    <h1>About Us</h1>
                </div>
                <div className="divtainer10">
                    <div className="hero-content">
                        <h2>Welcome To Sparkluxe Glassware</h2>
                        <p>
                        We are passionate about crafting exquisite glassware that elevates your 
                        everyday moments and special occasions. With a rich heritage of glassmaking spanning 10 years, 
                        we have become a trusted name synonymous with quality, innovation, and timeless design.
                        </p>
                        <button className="cta-button"><a href='/Learn'>Learn More</a></button>
                    </div>
                    <div className="hero-image">
                        <img src={require("./images/bk13.jpg") } alt="Hero" /> {/* Make sure to add the correct image path */}
                    </div>
                </div>
            </section>
        </div>
    
    );
}

export default AboutUs;

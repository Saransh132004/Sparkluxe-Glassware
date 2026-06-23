import React, { useEffect, useState } from 'react';
import "./stylehome.css";
function HomePage() {
  const images = [
    require("./images/OCEANBANNER1.png"),
    require("./images/rcrbanner91.png"),
    require("./images/durabanner5.png"),
    // require("./images/bk18.jpg"),
    // require("./images/bk17.jpeg")
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 3 seconds

    return () => clearInterval(interval); // Clear interval on component unmount
  }, [images.length]);

  
  return (
    <div>
      <div className="hero9">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt=""
            className={index === currentIndex ? "slide" : ""}
            
          />
        ))}
      </div>
      <section id="feature" className="section-p1">
        <div className='fe-box'>
        <a href='/holi'><img src={require("./images/Holi offer.png") } alt=''/></a>
        <h6>Holi Offer</h6>
        </div>
        <div className='fe-box'>
        <a href='/diwali'><img src={require("./images/diwalihehe.png") } alt=''/></a>
        <h6>Diwali Offer</h6>
        </div>
        <div className='fe-box'>
        <a href='/privacy'><img src={require("./images/privacy.jpg") } alt=''/></a>
        <h6>Policy</h6>
        </div>
        <div className='fe-box'>
        <a href='/brandcatalog'><img src={require("./images/BRANDS1.png") } alt=''/></a>
        <h6>Brand Catalogue</h6>
        </div>
      </section>
      <section id="product1" className="section-p1">
      <h2>Featured Products</h2>
      <p>New Modern Design Collections</p>
      <div className="pro-container">
        {/* Repeat the following block for each product */}
        <div className="pro">
          <a href='/ocean'><img src={require("./images/1015A21-MADISON-Bordeaux-2.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Ocean Madison</b></span>
            {/* <h5>Lexington</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/ocean'><img src={require("./images/1015F07-MADISON-Flute-Champagne-2-1.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Ocean Madison</b></span>
            {/* <h5>Madison</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/ocean'><img src={require("./images/1026D22-SANTE-Burgundy-1.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Ocean Madison</b></span>
            {/* <h5>Sante</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/ocean'><img src={require("./images/classic margarita-glass.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Ocean Madison</b></span>
            {/* <h5>Classic</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        {/* End of product block */}
        {/* Repeat the above block for other products */}
      </div>
      <div className="pro-container">
        {/* Repeat the following block for each product */}
        <div className="pro">
          <a href='/rcr'><img src={require("./images/TATTOO CHAMPAGNE.webp")} alt="" /></a>
          <div className="des">
            <span><b>RCR Tattoo</b></span>
            {/* <h5>Lexington</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/rcr'><img src={require("./images/TATTOO GOBLET.jpg")} alt="" /></a>
          <div className="des">
            <span><b>RCR Tattoo</b></span>
            {/* <h5>Madison</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/rcr'><img src={require("./images/6-BICCHIERI-TATTOO-MIXOLOGY-RCR_159567_1618988609_dettaglio.jpg")} alt="" /></a>
          <div className="des">
            <span><b>RCR Tattoo</b></span>
            {/* <h5>Sante</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/rcr'><img src={require("./images/TATTOO TUMBLER.jpg")} alt="" /></a>
          <div className="des">
            <span><b>RCR Tattoo</b></span>
            {/* <h5>Classic</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        {/* End of product block */}
        {/* Repeat the above block for other products */}
      </div>
      <div className="pro-container">
        {/* Repeat the following block for each product */}
        <div className="pro">
          <a href='/duralex'><img src={require("./images/bistro3.png")} alt="" /></a>
          <div className="des">
            <span><b>Duralex Mug</b></span>
            {/* <h5>Lexington</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/duralex'><img src={require("./images/duralex13.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Duralex Mug</b></span>
            {/* <h5>Madison</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/duralex'><img src={require("./images/duralex17.webp")} alt="" /></a>
          <div className="des">
            <span><b>Duralex Mug</b></span>
            {/* <h5>Sante</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        <div className="pro">
        <a href='/duralex'><img src={require("./images/almafi.jpg")} alt="" /></a>
          <div className="des">
            <span><b>Duralex Mug</b></span>
            {/* <h5>Classic</h5>
            <h4>Rs.1850</h4> */}
          </div>
          <a href="#"><i className="fa-sharp fa-solid fa-cart-shopping"></i></a>
        </div>
        {/* End of product block */}
        {/* Repeat the above block for other products */}
      </div>
    </section>
      </div>
  );
}

export default HomePage;

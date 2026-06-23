import React from 'react';
// import { Document, Page } from 'react-pdf';
import "./brand.css";
import rcrImage from './images/rcrbrand1.jpeg'; // Import the RCR image
import oceanImage from './images/oceanbrand5.png'; // Import the Ocean image
import duralexImage from './images/durabrand.jpg'; // Import the Duralex image
import RCRPDF from "../src/RCRNewMRP2023.pdf";
import OCEANPDF from "../src/Ocean-catalog-2019-2020N.pdf";
import DURALEXPDF from "../src/duralex-pdf.pdf";
const BrandCatalog = () => {
  return (
    <div className="brand-catalog">
      <h1>Brand Catalogue</h1>
      <div className="brand-pdf">
        <a href={RCRPDF}><img src={rcrImage} alt="RCR" /></a>
        <p>RCR</p>
        {/* <a href={RCRPDF} download="RCR.pdf" className="download-link">Download PDF</a> */}
      </div>
      <div className="brand-pdf">
        <a href={OCEANPDF}><img src={oceanImage} alt="Ocean" /></a>
        <p>Ocean</p>
        {/* <a href={OCEANPDF} download="Ocean.pdf" className="download-link">Download PDF</a> */}
      </div>
      <div className="brand-pdf">
        <a href={DURALEXPDF}><img src={duralexImage} alt="Duralex" /></a>
        <p>Duralex</p>
        {/* <a href={DURALEXPDF} download="Duralex.pdf" className="download-link">Download PDF</a> */}
      </div>
    </div>
  );
};

export default BrandCatalog;

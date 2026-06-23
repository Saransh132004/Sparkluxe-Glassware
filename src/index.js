import React from "react";
import ReactDOM from "react-dom";
// import "./index.css";
import App from "./App";
// import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

ReactDOM.render(
  <BrowserRouter>
    <React.StrictMode>
    <Navbar />
      <App />
    <Footer />
    </React.StrictMode>
  </BrowserRouter>,
  document.getElementById("root")
);
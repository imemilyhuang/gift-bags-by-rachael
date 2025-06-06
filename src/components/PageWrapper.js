import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

const PageWrapper = ({children}) => {
  return (
    <>
    <Navbar />
          
    <div>
      {children}
    </div>
    
    <Footer />
    <ScrollToTop />
    </>
  );
};

export default PageWrapper;
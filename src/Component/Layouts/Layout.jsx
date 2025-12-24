import React from 'react';
import Header from './header';
import Footer from './Footer';

function Layout({ children }) {

  return (
    <>
    <Header />
    <div className="layout-container">
        {children}
    </div>
    <Footer />
    </>
  );
}   

export default Layout;
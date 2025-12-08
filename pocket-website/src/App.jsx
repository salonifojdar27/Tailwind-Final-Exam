// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Navbar from './Components/Navbar';
// import HeroSection from './Components/HeroSection';
// import Portfolio from './Components/Portfolio';
// import TipsSection from './Components/TipsSection';
// import Pricing from './Components/Pricing';
// import FAQSection from './Components/FAQSection';
// import Footer from "./Components/Footer";
// import Features from './Components/Features';
// import Reviews from './Components/Reviews';
// import Login from "./pages/Login";

// const App = () => {
//   return (
//     <>

//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/login" element={<Login />}></Route>
//         </Routes>
//         <HeroSection />
//         <Features />
//         <Portfolio />
//         <TipsSection />
//         <Reviews />
//         <Pricing />
//         <FAQSection />
//         <Footer />
//       </BrowserRouter>
//     </>
//   )
// }

// export default App


import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import Portfolio from './Components/Portfolio';
import TipsSection from './Components/TipsSection';
import Pricing from './Components/Pricing';
import FAQSection from './Components/FAQSection';
import Footer from "./Components/Footer";
import Features from './Components/Features';
import Reviews from './Components/Reviews';
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

const Home = () => (
  <>
    <Navbar />
    <HeroSection />
    <Features />
    <Portfolio />
    <TipsSection />
    <Reviews />
    <Pricing />
    <FAQSection />
    <Footer />
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

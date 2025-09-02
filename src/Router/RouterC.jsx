// import { BrowserRouter } from "react-router-dom"

import { Categaries } from "../Pages/Categaries";
import { Footer } from "../Pages/Footer";
import { Route, Routes } from "react-router-dom";
import { Home } from "./Home";
import { Giftingstore } from "../Pages/Giftingstore";
import { Corporateorder } from "../Pages/Corporateorder";
import { Navigate } from "../Pages/Navigate";
import { Navigatesale } from "../Pages/Navigatesale";
import { Navbar } from "../Pages/navbar";
import { Sale } from "../Pages/Sale";


export function RouterC() {
  return (
    <>
      <Navbar/>
      {/*

        <Sale/>
        <Prime/>
        <Categaries/>
        <Footer/> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sale" element={<Sale/>} />
        <Route path="/corporateorder" element={<Corporateorder/>} />
        <Route path="/store" element={<Giftingstore/>} />
        <Route path="/nav/:id" element={<Navigate/>}/>
        <Route path="/sakthi/:id" element={<Navigatesale/>}/>
        {/* <Route path="footer" element={<Footer />} /> */}
      </Routes>
      <Footer/>
    </>
  );
}

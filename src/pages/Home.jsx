import React from "react";
import { Outlet } from "react-router-dom";
import Logo from "../components/Logo";
import Navigation from "../components/Navigation";
import { CryptoProvider } from "../context/CryptoContext";
import { TrendingProvider } from "../context/TrendingContext";
import { StrongeProvider } from "../context/StorgeContext";

const Home = () => {
  return (
    <CryptoProvider>
    <TrendingProvider>
      <StrongeProvider>
      <main className="w-full h-full flex flex-col first-letter: container-center items-center relative text-white font-nunito ">
        <div className="w-screen h-screen bg-gray-300 fixed -z-10" />
        <Logo />
        <Navigation />
        <Outlet />
      </main>
      </StrongeProvider>
     </TrendingProvider>
    </CryptoProvider>
  );
};

export default Home;

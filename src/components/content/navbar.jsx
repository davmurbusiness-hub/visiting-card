import React from 'react';
import BarButton from "../UI/barButton/BarButton.jsx";
import helmetIMG from "../../assets/bike-helmet.png";
import hikingIMG from "../../assets/hiking.png";
import Logo from "../../assets/logo-djan/Logo.jsx";


const Navbar = () => {

  console.log("свага")

  return (
    <div className="navbar">
      <Logo/>
      <BarButton onClick={null} src={hikingIMG}>Программа</BarButton>
      <BarButton onClick={null} src={helmetIMG}>Экипировка</BarButton>
    </div>

  );
};

export default Navbar;
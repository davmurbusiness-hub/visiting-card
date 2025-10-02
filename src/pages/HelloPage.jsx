import React from 'react';
import classes from "../styles/HelloPages.module.css"
import titleimage from "../assets/img.png"
import Navbar from "../components/content/navbar.jsx";

const HelloPage = () => {

  return (
    <div className={classes.page}>
      <div className={classes.imageconteiner}>
        <img src={titleimage} alt={"Добро пожаловать в Джан-Туган!"} className={classes.titleimage}></img>
      </div>
      <div className={classes.infocontainer}>
        <Navbar/>
      </div>
    </div>
  );
};

export default HelloPage;
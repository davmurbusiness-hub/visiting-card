import React from 'react';
import pic from "../djanLogo.png"
import classes from "./logo.module.css"

const Logo = () => {
  return (
    <div className={classes.logo}>
      <img src={pic} alt={"Нам пиздец"} className={classes.picLogo} />
      <div className={classes.textLogo}>Джан-Туган</div>
    </div>
  );
};

export default Logo;
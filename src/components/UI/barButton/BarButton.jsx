import React from 'react';
import classes from './barButton.module.css'


const BarButton = ({children, onClick, src}) => {
  return (
    <div className={classes.container}>
      <img src={src} alt={src} className={classes.icon} />
      <div className={classes.button} onClick={onClick} >
        {children}
      </div>

    </div>
  );
};

export default BarButton;
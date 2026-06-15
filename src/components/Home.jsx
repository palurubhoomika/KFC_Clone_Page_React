import React from "react";
import swiggy from "../Images/swiggy.webp";
import zomato from "../Images/zomato.webp";
import kfc from "../Images/kfc_png.webp";

const Home = () => {
  return (
    <div className="hero">
      <div className="left">
        <span className="title">
        TASTE THE BEST KFC CHICKEN.
      </span>
<p>
KFC (Kentucky Fried Chicken) is a global fast-food restaurant chain renowned for its signature fried chicken seasoned with a secret blend of 11 herbs and spices. Founded by Colonel Harland Sanders, it operates over 33,000 restaurants in 149 countries, making it the second-largest restaurant chain in the world
</p>
<div className="btns" >
  <button className="btn">ORDER NOW</button>
   <button className="btn1">KFC CHICKEN </button>
</div>
<div className="social">
  <span className="scoial-1">Also Available On</span>
  <div className="social-icons">
   <img src={swiggy} alt=""/>
  <img src={zomato} alt=""/>
  </div>
</div>
</div>
      <div className="right">
        <img src={kfc} alt=""/>
      </div>
    </div>
  )
};

export default Home;
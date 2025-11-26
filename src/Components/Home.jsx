import React, { useState } from "react";
import '../styles/Home.css';
import Safserve from "./Safserve";
import Airserve from "./Airserve";





export default function Home() {
  const [active, setActive] = useState("safaricom");

   let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX - touchEndX;

    if (diff > 60) {
      // Swipe Left → Airtel
      setActive("airtel");
    } else if (diff < -60) {
      // Swipe Right → Safaricom
      setActive("safaricom");
    }
  };

  
  return (
    <div
      className="tab-container mt-1"
      style={{
        background: active === "safaricom" ? "green" : "red",
      }}

       onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}

    >
      <div className="buttons d-flex justify-content-center">
      
      <button
        className={`tab-btn ${active === "safaricom" ? "active" : ""}`}
        onClick={() => setActive("safaricom")}
      >
        <img className="image me-1" src="/public/Saflogo.jpg"/> 
        Safaricom
      </button>

      <button
        className={`tab-btn ${active === "airtel" ? "active" : ""}`}
        onClick={() => setActive("airtel")}
      >
        
         <img className="image me-1" src="/Airlogo.png"/> 
        Airtel
      </button>
      

      </div>

      {active === "safaricom" && <Safserve/>}
      {active === "airtel" && <Airserve/>}
      
    </div>
    
    

  );
}



l
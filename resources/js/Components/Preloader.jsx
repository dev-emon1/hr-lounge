import React from "react";
import "../../../public/assets/css/preloader.css";
// import "@/assets/css/preloader.css";

export default function Preloader() {
    return (
        // <div className="preloader" aria-hidden="true">
        //     <div className="spinner">Loading...</div>
        // </div>
        <div className="preloader">
             <img 
                // src="/assets/images/preloader.gif"
                src="/assets/images/logo1.gif"
                alt="Loading..." 
                className="preloader-image" 
            />
        </div>
    );
}

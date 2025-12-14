import React from "react";

const WelcomeHead = () => {

    
    return (
        <div className="w-full h-20 flex justify-between items-center px-10 ">
            <span>Logo</span>
            <span className="flex gap-10">
                <button>About</button>
                <button>How it works</button>
                <button>Testimonial</button>
                <button>Get Started</button>
            </span>
        </div>
    );
};

export default WelcomeHead;

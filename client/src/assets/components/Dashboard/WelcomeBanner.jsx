import React from 'react';

const WelcomeBanner = () => {
  return (
    <div className="w-full flex justify-center items-center bg-base-100 rounded-xl shadow-md p-4 md:p-6 overflow-hidden">
      <img
        src="/photo/hero.png"
        alt="DevBridge Banner"
        className="w-full h-auto max-h-[250px] object-contain"
      />
    </div>
  );
};

export default WelcomeBanner;
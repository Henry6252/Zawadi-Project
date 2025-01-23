import React from 'react';
import pricingImage from '../../assets/pricing.png'; // Adjust the path as needed

const PricingSection = () => {
  return (
    <section className="text-center py-10 px-4 bg-gray-100">
      {/* Header Section */}
      <header className="mb-8">
      <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#100D28] to-[#1A173A] bg-clip-text text-transparent">
          Pricing
        </h2>
        <p className="text-gray-600 text-lg">
          Pricing for everyone. Choose your plan now! <br />
          <span className="text-sm text-gray-500">* Licenses billed per classroom termly</span>
        </p>
      </header>

      {/* Plans Container */}
      <div className="flex justify-center items-center flex-wrap">
        <img
          className="w-[90%] sm:w-[80%] md:w-[60%] lg:w-[50%] max-w-[500px] mx-auto rounded-lg shadow-md object-contain"
          src={pricingImage}
          alt="Pricing details"
        />
      </div>
    </section>
  );
};

export default PricingSection;

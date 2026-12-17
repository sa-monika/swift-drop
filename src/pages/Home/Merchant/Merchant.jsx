import React from "react";
import frame from "../../../assets/frame.png";
const Merchant = () => {
  return (
    <div className="mb-12 sm:mb-16 md:mb-20 w-11/12 mx-auto relative rounded-xl overflow-hidden">
      <img
        className="w-full h-[380px] sm:h-[400px] md:h-[420px] lg:h-auto lg:min-h-[400px] object-cover rounded-xl"
        src={frame}
        alt="SwiftDrop courier service"
      />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center md:items-start text-center md:text-left px-5 sm:px-8 md:px-10 lg:px-16">
        <h2 className="font-bold mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white max-w-2xl">
          Merchant and Customer Satisfaction is Our First Priority
        </h2>

        <p className="max-w-md text-gray-200 text-xs sm:text-sm md:text-base">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. Pathao courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-5 w-full sm:w-auto">
          <button className="btn btn-sm sm:btn-md bg-primary hover:bg-secondary hover:text-white border-none w-full sm:w-auto">
            Become a Merchant
          </button>

          <button className="btn btn-sm sm:btn-md w-full sm:w-auto">
            Earn with SwiftDrop Courier
          </button>
        </div>
      </div>
    </div>
  );
};

export default Merchant;

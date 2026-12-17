import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import banner1 from "../../../assets/banner1.png";
import banner2 from "../../../assets/banner2.png";
import banner3 from "../../../assets/banner3.png";
const Banner = () => {
  return (
    <Carousel autoPlay={true} infiniteLoop={true}>
      {/* Slide One */}
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-5 p-5 sm:p-8 lg:p-10">
        <div className="flex-1 w-full">
          <p className="text-3xl sm:text-4xl lg:text-6xl font-bold max-w-168 leading-tight lg:leading-20 text-center md:text-left">
            We Make Sure Your
            <span className="text-primary"> Parcel Arrives</span> On Time - No
            Fuss.
          </p>

          <p className="text-base sm:text-lg text-center md:text-left text-gray-500 my-5 max-w-150 mx-auto md:mx-0">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <img
            className="object-cover w-64 h-64 sm:w-80 sm:h-80 lg:w-100 lg:h-100"
            src={banner1}
            alt="Parcel delivery"
          />
        </div>
      </div>

      {/* Slide Two */}
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-5 p-5 sm:p-8 lg:p-10">
        <div className="flex-1 w-full">
          <p className="text-3xl sm:text-4xl lg:text-6xl font-bold max-w-168 leading-tight lg:leading-20 text-center md:text-left">
            <span className="text-primary">Delivering</span> Convenience,
            <br />
            <span className="text-primary">One Click</span> at a Time
          </p>

          <p className="text-base sm:text-lg text-center md:text-left text-gray-500 my-5 max-w-150 mx-auto md:mx-0">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <img
            className="object-cover rounded-full w-64 h-64 sm:w-80 sm:h-80 lg:w-100 lg:h-100"
            src={banner3}
            alt="Convenient parcel delivery"
          />
        </div>
      </div>

      {/* Slide Three */}
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-5 p-5 sm:p-8 lg:p-10">
        <div className="flex-1 w-full">
          <p className="text-3xl sm:text-4xl lg:text-6xl font-bold max-w-168 leading-tight lg:leading-20 text-center md:text-left">
            Fastest
            <span className="text-primary">
              <br /> Delivery
            </span>{" "}
            & Easy
            <span className="text-primary">
              <br /> Pickup
            </span>
          </p>

          <p className="text-base sm:text-lg text-center md:text-left text-gray-500 my-5 max-w-150 mx-auto md:mx-0">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        <div className="flex-1 flex justify-center items-center">
          <img
            className="object-cover rounded-full w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-80"
            src={banner2}
            alt="Fast parcel delivery"
          />
        </div>
      </div>
    </Carousel>
  );
};

export default Banner;

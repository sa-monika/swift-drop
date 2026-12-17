import React from "react";

const Faq = () => {
  const faqs = [
    {
      question: "How can I send a parcel with SwiftDrop?",
      answer:
        "Create an account, log in, and go to the Book Parcel section. Enter the pickup and delivery details, parcel information, and confirm your booking. Our team will handle the rest.",
    },
    {
      question: "How can I track my parcel?",
      answer:
        "You can track your parcel using its unique Tracking ID. Log in to your account and visit the parcel tracking section to check the latest delivery status.",
    },
    {
      question: "How much does parcel delivery cost?",
      answer:
        "Delivery charges depend on the parcel weight, pickup location, and delivery destination. You can check the applicable delivery charge while booking your parcel.",
    },
    {
      question: "What payment methods are available?",
      answer:
        "SwiftDrop supports online payments through Stripe. You can securely complete your parcel payment during the booking process.",
    },
    {
      question: "Can I cancel a parcel booking?",
      answer:
        "Parcel cancellation depends on its current delivery status. Please contact our support team as soon as possible if you need to cancel a booking.",
    },
  ];

  return (
    <div className="mx-auto w-11/12 max-w-6xl text-center space-y-4 mb-20 mt-10 px-2 sm:px-4">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-secondary my-5">
          Frequently Asked Questions
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-500 my-3 max-w-2xl">
          Have questions about SwiftDrop? Find answers about parcel booking,
          tracking, payments, delivery services, and more. We're here to make
          your delivery experience simple and hassle-free.
        </p>
      </div>

      {/* Q&A */}
      <div className="space-y-4 text-left">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="collapse collapse-arrow bg-base-100 border border-base-300 rounded-lg"
          >
            <input
              type="radio"
              name="swift-drop-faq"
              defaultChecked={index === 0}
            />

            <div className="collapse-title font-semibold text-sm sm:text-base">
              {faq.question}
            </div>

            <div className="collapse-content text-xs sm:text-sm text-gray-500 leading-relaxed">
              {faq.answer}
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="pt-5">
        <button
          onClick={() => (window.location.href = "/contact")}
          className="btn bg-primary hover:bg-secondary hover:text-white border-none"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default Faq;

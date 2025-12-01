"use client";

import { useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const testimonials = [
    {
      name: "Yash",

      message:
        "I had taken my personal loan from Tata Capital and executive Nitu Chauhan supported her best throughout the process. The approval was quick and with a good rate of interest.",
    },
    {
      name: "Goutham N",

      message:
        "I got a call from Sapna Motwani who explained the Standard Chartered Credit Card so well. My card got approved in no time. Excellent support throughout!",
    },
    {
      name: "Sabdar Ali Shaikh",

      message:
        "Excellent service — thank you Monica and Mukesh for helping me complete the loan process smoothly and professionally. I really appreciate your hard work.",
    },
    {
      name: "Kiran Kumar",

      message:
        "Would like to appreciate Mr. Manjeet Dahiya for taking accountability and staying connected through every query. Great job and excellent service!",
    },
    {
      name: "Bhanu Naidu",

      message:
        "I applied for a personal loan on NCS Earn Mitra. Manish Sharma was knowledgeable and efficient — great follow-ups and excellent communication. Highly recommended!",
    },
  ];
  return (
    <section className="bg-gray-50 py-12" id="testimonials">
      <div className="max-w-[1600px] mx-auto px-4 relative">
        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-16 md:mb-8">
          NCS Earn Mitra&apos;s Success Stories
        </h3>
        <div className="relative ">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{
              delay: 2500, // 3 seconds
              disableOnInteraction: false, // keeps autoplay after user swipes
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop={true}
            className="pb-10 flex"
          >
            <div className="flex ">
              {testimonials.map((t, i) => (
                <SwiperSlide
                  key={i}
                  className="mb-3 w-full flex justify-center "
                >
                  <div className="bg-white rounded-xl  shadow-md hover:shadow-lg transition p-6 h-full flex flex-col justify-between">
                    <p className="text-gray-700 italic mb-4 md:min-h-[92px] lg:min-h-[142px] 2xl:min-h-[92px]">
                      “{t.message}”
                    </p>
                    <div className="border-t pt-3 mt-auto">
                      <p className="font-semibold text-[#4eb543]">{t.name}</p>

                      <div className="flex mt-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400">
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </div>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

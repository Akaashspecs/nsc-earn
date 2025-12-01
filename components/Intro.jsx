"use client";

import Image from "next/image";
import Link from "next/link";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const Intro = () => {
  return (
    <div className="relative   md:py-0 py-10">
      <div className="bg-[linear-gradient(0.59deg,#edfcff_50.93%,rgba(243,253,255,0)_100%)] bottom-0 w-full  z-10 flex    h-full">
        <img
          src="/top-banner-background.png"
          className=" h-[320px] absolute bottom-0 object-cover right-0"
        />

        <div className="flex w-full md:gap-5 justify-around md:flex-row flex-col  md:mt-10 md:pl-7 2xl:pl-0">
          <div className="relative w-full  max-w-[950px]   flex flex-col  items-center md:items-start mb-10 md:mb-0 px-5 md:px-0">
            <div className="text-[30px] lg:text-[45px] lg:leading-13 max-w-[940px] mt-3 md:mt-10 text-center md:text-start ">
              Best Platform to sell{" "}
              <h1 className=" inline text-green-500/70 font-semibold">
                {" "}
                Financial and Banking Services
              </h1>{" "}
              online
            </div>
            <div className="mt-5  lg:text-[20px] text-gray-800 max-w-[600px] text-center md:text-start">
              Learn & Earn From Anywhere By Referring Customers And Educating
              Them On The Products Being Offered.
            </div>
            <a
              href="/india-earn.apk"
              className="bg-blue-500 w-fit px-3 py-3 text-white rounded-2xl mt-5 block lg:hidden"
            >
              Download Now
            </a>
            <Link
              href={"/partner"}
              className="bg-blue-500 w-fit px-3 py-3 text-white rounded-2xl mt-5 hidden lg:block"
            >
              Register Now
            </Link>
          </div>
          <div className="relative md:mb-10  lg:block flex justify-center">
            <Image
              width={512}
              height={521}
              alt="app"
              className="md:pr-5 px-5"
              src={"/mobile-agents.png"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;

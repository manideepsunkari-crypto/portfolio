"use client";
import { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import {
  CertificationsDescription,
  CertificationsEndText,
  CertificationsList,
  CertificationsTitle,
} from "@/data";
import Card from "./Card";

const Certifications = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-88%"]);

  return (
    <div id="certifications" className="w-screen">
      {/* desktop view */}
      <section
        ref={targetRef}
        className="hidden md:block lg:block relative h-[300vh] bg-[#020202]"
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-8 items-center">
            <div className="w-[500px] pl-[3rem]">
              <h2 className="text-left font-bold text-5xl sm:text-5xl lg:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none">
                {CertificationsTitle}
              </h2>

              <p className="text-white opacity-50 w-[400px] mt-3">
                {CertificationsDescription}
              </p>
            </div>
            {CertificationsList.map((card: any, index: number) => {
              return <Card card={card} key={card.name} index={index} />;
            })}
            <p
              className="font-bold text-4xl sm:text-5xl lg:text-4xl bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none pl-16"
              style={{ textAlign: "center", width: "500px" }}
            >
              {CertificationsEndText}
            </p>
          </motion.div>
          <div className="absolute bottom-24 right-0 text-md bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none text-center left-0">
            Keep scrolling 👇
          </div>
        </div>
      </section>

      {/* mobile view */}
      <section className="block pt-8 h-auto sm:block md:hidden lg:hidden relative bg-[#141516]">
        <h2 className="font-bold pl-4 text-3xl sm:text-4xl lg:text-5xl bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none">
          {CertificationsTitle}
        </h2>
        <p className="text-white opacity-50 mt-3 pl-4">
          {CertificationsDescription}
        </p>
        <div className="flex flex-col items-center m-4 sm:m-4">
          {CertificationsList.map((card: any, index: number) => {
            return <Card card={card} key={card.name} index={index} />;
          })}
          <p
            className="font-bold text-3xl sm:text-3xl lg:text-4xl bg-clip-text text-transparent bg-gradient-to-b from-green-400 to-blue-500 pointer-events-none pb-16 pt-8"
            style={{ textAlign: "center", width: "300px" }}
          >
            {CertificationsEndText}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Certifications;
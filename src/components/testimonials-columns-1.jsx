"use client";
import React from "react";
import { motion } from "motion/react";


export const TestimonialsColumn = (props) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-2 pb-2">
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role, metric, metricLabel }, i) => (
                <div
                  className="p-8 rounded-2xl border-2 border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300 w-full"
                  key={i}>
                  <div className="text-gray-700 mb-4">{text}</div>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full" />
                    <div className="flex flex-col">
                      <div className="font-semibold text-gray-900 leading-5">{name}</div>
                      <div className="text-sm text-gray-600 leading-5">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

;
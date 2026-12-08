import Image from "next/image";
import { useState, useRef } from "react";
import ProductVisual from "@/components/PageSections/ProductVisual";
import { SIGNUP_ORIGIN } from '@/config/pricing.mjs';

export default function CompactFeatureCard({
  index,
  title,
  subheading,
  description,
  image,
  count,
}) {
  return (
    <>
      <div className="glass-card bg-[#f9f1ef] flex flex-col feature-glow">
        <div className="p-8 sm:p-10 md:p-12 flex-1">
          <p
            className={`uppercase text-base font-medium mb-6 text-black`}
          >
            {subheading}
          </p>
          <h3 className="mb-8 text-2xl md:text-4xl font-medium md:leading-[48px] text-black">
            {title}
          </h3>
          <p className="mb-8 text-gray-500 leading-[28px]">{description}</p>
          <a href={`${SIGNUP_ORIGIN}/register?type=business&plan=business&business_plan=business`} target="_blank" rel="noopener noreferrer" className="text-base font-semibold cursor-pointer text-primary-600">
            Get started
          </a>
        </div>
        <div className="cinematic-frame bg-[#f9f1ef] p-6 sm:p-8 md:p-10">
          <div className="cinematic-vignette rounded-lg overflow-hidden">
            <ProductVisual image={image} title={title} />
          </div>
        </div>
      </div>
    </>
  );
}

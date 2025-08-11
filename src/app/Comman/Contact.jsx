"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowRight, Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="1100"
      id="contact"
      className="pinnedContact scrollShadow container px-4 w-full my-14 overflow-hidden scrollHide"
    >
      <div className="bg-white rounded-xl p-10">
        {/* Title */}
        <div
          data-aos="fade-up-right"
          data-aos-duration="1200"
          className="flex items-center my-3"
        >
          <h2 className="text-4xl font-bold">Contact Me</h2>
          <span>
            <ArrowRight strokeWidth={2.25} size={36} />
          </span>
        </div>

        {/* Static Details */}
        <div
          data-aos="fade-up-left"
          data-aos-duration="1200"
          className="space-y-4 text-lg font-medium text-gray-700"
        >
          <p className="flex items-center gap-2">
            <Phone size={20} className="text-primary" />
            <span>9982532590</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail size={20} className="text-primary" />
            <Link
              href="mailto:Woodtak9127@gmail.com"
              className="text-primary hover:underline"
            >
              Woodtak9127@gmail.com
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

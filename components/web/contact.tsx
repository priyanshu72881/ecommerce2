"use client";

import Image from "next/image";
import React from "react";

export default function Contact() {
  return (
    <div className="w-full p-3.5" style={{ background: 'var(--store-background, #f8fafc)' }}>
      {/* Top Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-0 pt-14 pb-10">
        <p className="font-semibold mb-2" style={{ color: 'var(--store-primary, #16a34a)' }}>How can help you ?</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-snug text-black">
          Let us know how <br /> we can help you
        </h2>

        <p className="text-gray-500 mt-4 max-w-3xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
          luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
          <div>
            <h4 className="font-bold mb-1 text-black">01. Visit Feedback</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>

            <h4 className="font-bold mt-6 mb-1 text-black">03. Billing Inquiries</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-1 text-black">02. Employer Services</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>

            <h4 className="font-bold mt-6 mb-1 text-black">04. General Inquiries</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="w-full h-[350px]">
        <iframe
          src="https://www.openstreetmap.org/export/embed.html"
          className="w-full h-full rounded-md"
        ></iframe>
      </div>

      {/* Office Blocks */}
      <section className="max-w-7xl mx-auto px-5 lg:px-0 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 text-black">
        {[
          { title: "Office" },
          { title: "Studio" },
          { title: "Shop" },
        ].map((loc, i) => (
          <div key={i}>
            <h4 className="font-bold text-lg">{loc.title}</h4>
            <p className="text-gray-600 text-sm mt-3">205 North Michigan Avenue, Suite 810</p>
            <p className="text-gray-600 text-sm">Chicago, 60601, USA</p>
            <p className="text-sm mt-2">Phone: 123-456-7890</p>
            <button className="mt-4 px-4 py-2 rounded-md text-sm" style={{ background: 'var(--store-primary, #16a34a)', color: 'var(--store-active-text, #fff)' }}>
              View map
            </button>
          </div>
        ))}
      </section>

      {/* Form Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-10 pb-16">
        <div>
          <p className="font-medium" style={{ color: 'var(--store-primary, #16a34a)' }}>Contact form</p>
          <h2 className="text-3xl font-bold mt-1 text-black">Drop Us a Line</h2>
          <p className="text-gray-500 text-sm mt-1">
            Your email address will not be published. Required fields are marked *
          </p>

          <form className="mt-6 space-y-4 text-black">
            <div className="grid grid-cols-2 gap-4 text-black">
              <input type="text" placeholder="First Name" className="border p-3 rounded-md w-full" />
              <input type="email" placeholder="Your Email" className="border p-3 rounded-md w-full" />
            </div>
            <input type="text" placeholder="Your Phone" className="border p-3 rounded-md w-full text-black" />
            <input type="text" placeholder="Subject" className="border p-3 rounded-md w-full text-black" />
            <textarea placeholder="Message" className="border p-3 rounded-md w-full h-32 text-black"></textarea>

            <button className="mt-2 px-6 py-3 rounded-md" style={{ background: 'var(--store-primary, #16a34a)', color: 'var(--store-active-text, #fff)' }}>
              Send message
            </button>
          </form>
        </div>

        <div className="flex justify-center">
          <Image
            src="/contact-photo.jpg"
            width={380}
            height={460}
            alt="contact image"
            className="rounded-xl object-cover"
          />
        </div>
      </section>
    </div>
  );
}

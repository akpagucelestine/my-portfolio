"use client"
import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaPhone } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { IoIosSend } from "react-icons/io";

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="bg-white dark:bg-[#0b1220] text-black dark:text-white py-24 transition-all duration-500"
      >
        <div className="max-w-6xl mx-auto px-6">

          <div className="contact-wrapper">

            {/* LEFT SIDE */}
            <div>

              <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-5">
                LET'S CONNECT
              </p>

              <h2 className="text-5xl md:text-6xl font-serif leading-tight mb-8">
                Have an idea?{" "}
                <span className="text-yellow-500/70">
                  Let's build it.
                </span>
              </h2>

              <p className="text-gray-700 dark:text-gray-300 text-xl leading-relaxed mb-10 max-w-xl">
                Reach out for collaborations, research,
                or to just say hi — I reply within
                24 hours.
              </p>

              {/* CONTACT INFO */}
              <div className="space-y-6">

                <div className="flex items-center gap-4 text-lg">
                  <CiMail 
                    className="text-yellow-500/70"
                    size={22}
                  />

                  <span className="text-black dark:text-white">
                    hello@akpagucelestine@mail.com
                  </span>
                </div>

                <div className="flex items-center gap-4 text-lg">
                  <FaPhone 
                    className="text-yellow-500/70"
                    size={22}
                  />

                  <span className="text-black dark:text-white">
                    +234 702 692 6766
                  </span>
                </div>

                <div className="flex items-center gap-4 text-lg">
                  <CiLocationOn 
                    className="text-yellow-500/70"
                    size={22}
                  />

                  <span className="text-black dark:text-white">
                    Available worldwide · Remote
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <form
              action="https://formsubmit.co/akpagucelestine@gmail.com"
              method="POST"
              className="space-y-6"
            >

              {/* Disable captcha */}
              <input
                type="hidden"
                name="_captcha"
                value="false"
              />

              {/* Optional success page */}
              <input
                type="hidden"
                name="_next"
                value="http://localhost:3000/"
              />

              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="contact-input"
              />

              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                className="contact-input"
              />

              <textarea
                name="message"
                placeholder="Tell me about your project..."
                rows="6"
                required
                className="contact-input resize-none"
              ></textarea>

              <button
                type="submit"
                className="contact-button"
              >
                Send Message

                <IoIosSend size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

    </>
  )
}

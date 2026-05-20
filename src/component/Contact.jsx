"use client"
import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaPhone } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { IoIosSend } from "react-icons/io";
import { useForm } from "react-hook-form";



export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // SUBMIT FUNCTION
  const onSubmit = async (data) => {

    try {

      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {

        reset();

        window.location.reload();

      } else {

        console.log(result);

        alert(result.error || "Something went wrong");
      }

    } catch (error) {

      console.log(error);

      alert("Failed to send message");
    }
  };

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
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Your name"
                className="contact-input"

                {...register("name", {
                  required: "Name is required",
                })}
              />

              {errors.name && (
                <p className="text-red-500 text-sm">
                  {errors.name.message}
                </p>
              )}

              <input
                type="email"
                placeholder="Your email"
                className="contact-input"

                {...register("email", {
                  required: "Email is required",
                })}
              />

              {errors.email && (
                <p className="text-red-500 text-sm">
                  {errors.email.message}
                </p>
              )}

              <textarea
                rows="6"
                placeholder="Tell me about your project..."
                className="contact-input resize-none"

                {...register("message", {
                  required: "Message is required",
                })}
              />

              {errors.message && (
                <p className="text-red-500 text-sm">
                  {errors.message.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-button"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>
        </div>
      </section>

    </>
  )
}

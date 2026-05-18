"use client"
import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoArrowForwardSharp } from "react-icons/io5";

export default function Hero() {
    return (
        <>
            <section
                id="home"
                className="relative min-h-screen h-full mt-15 flex items-center justify-center bg-white dark:bg-[#0b1220] text-black dark:text-white overflow-hidden transition-colors duration-500"
            >
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/transitor.jpeg"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-white/70 dark:bg-[#0b1220]/80 transition-all duration-500"></div>
                </div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

                    {/* LEFT */}
                    <div>
                        {/* Available badge */}
                        <div className="flex items-center border w-55 border-yellow-500/70 px-4 py-1 rounded-full gap-2 mt-6">
                            <span className="w-2 h-2 bg-yellow-500/70 rounded-full animate-pulse"></span>
                            <span className=" text-sm text-yellow-500/70">
                                AVAILABLE FOR WORK
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl font-bold text-[18px] font-serif leading-tight mt-6">
                            Crafting <span className="text-yellow-500/70">code</span> & <br />
                            understanding <span className="text-yellow-500/70">people</span>.
                        </h1>

                        {/* Paragraph */}
                        <p className="text-gray-700 dark:text-gray-300 mb-4 max-w-lg mt-2 transition-all duration-500">
                            I'm <span className="font-semibold text-black dark:text-white transition-all duration-500">A.C. Azoshubel</span> — a Web Developer and Sociologist building
                            human-centered digital experiences that bridge technology, culture, and community.
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-4 mb-4">
                            <a
                                href="#projects"
                                className="bg-yellow-500/70 text-black px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition"
                            >
                                View My Work <IoArrowForwardSharp />
                            </a>

                            <a
                                href="#contact"
                                className="border border-yellow-500/70 px-6 py-3 rounded-full hover:bg-yellow-500/70 hover:text-black transition"
                            >
                                Let’s Talk
                            </a>
                        </div>

                        {/* Socials */}
                        <div className="flex gap-5 text-xl mb-10 text-gray-700 dark:text-gray-400 transition-all duration-500">
                            <a href="https://github.com/akpagucelestine"><FaGithub /></a>
                            <a href="https://www.linkedin.com/in/celestine-akpagu-8902b5372?utm_source=share_via&utm_content=profile&utm_medium=member_ios"><FaLinkedinIn /></a>
                            <a href="https://x.com/Azoshubel_"><FaXTwitter /></a>
                            <a href="#"><FaInstagram /></a>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="relative flex justify-center font-bold text-[15px] animate-float">

                        {/* Floating Badge Top */}
                        <div className="absolute top-10 left-10 bg-white dark:bg-[#0f1b2e] text-black dark:text-white border border-yellow-500/20 transition-all duration-500 px-4 py-2 rounded-full text-sm flex items-center gap-2">
                            {"⚡ 5+ Years "}
                        </div>

                        {/* Logo Circle */}
                        <div className="w-80 h-80 rounded-full border-4 border-yellow-500/70 flex items-center justify-center ">
                            <img src="/logoImage.jpeg" alt="" className="w-full rounded-full" />
                        </div>

                        {/* Bottom Badge */}
                        <div className="absolute bottom-10 right-10 bg-white dark:bg-[#0f1b2e] text-black dark:text-white px-4 py-2 rounded-full text-sm">
                            {"</> Dev + Sociology"}
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-2xl text-yellow-500/70 mb-4">
                    <IoIosArrowDown />
                </div>

                {/* Ticker */}
                <div className="absolute bottom-0 font-bold text-[20px] w-full bg-white dark:bg-[#0b1220] overflow-hidden transition-all duration-500">
                    <div className="animate-marquee whitespace-nowrap py-3 text-yellow-500/70 flex gap-10">
                        <span>★ Web Development</span>
                        <span>★ Sociology Research</span>
                        <span>★ UI/UX Design</span>
                        <span>★ Community Insight</span>
                    </div>
                </div>
            </section>

        </>
    )
}

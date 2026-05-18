import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
    const socialLinks = [
        {
            icon: <FaGithub size={20} />,
            link: "https://github.com/akpagucelestine",
        },

        {
            icon: <FaLinkedinIn size={20} />,
            link: "https://www.linkedin.com/in/celestine-akpagu-8902b5372?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        },

        {
            icon: <FaXTwitter size={20} />,
            link: "https://x.com/Azoshubel_",
        },

        {
            icon: <FaInstagram size={20} />,
            link: "https://instagram.com/",
        },

        {
            icon: <FaFacebook size={20} />,
            link: "https://facebook.com/",
        },

        {
            icon: <FaYoutube size={20} />,
            link: "https://youtube.com/",
        },

        {
            icon: <IoIosMail size={20} />,
            link: "mailto:hello@yourmail.com",
        },
    ];

    return (
        <>
            <footer className="bg-white dark:bg-[#0b1220] text-black dark:text-white border-t border-yellow-500/70 transition-all duration-500">

                <div className="max-w-7xl mx-auto px-6 py-20">

                    {/* TOP */}
                    <div className="grid md:grid-cols-3 gap-14">

                        {/* LEFT */}
                        <div>

                            <div className="flex items-center gap-4 mb-7">

                                <img
                                    src="/logoImage.jpeg"
                                    alt="logo"
                                    className="w-16 h-16 rounded-full border border-yellow-500/70 object-cover"
                                />

                                <h2 className="text-4xl font-serif">
                                    A.C.{" "}
                                    <span className="text-yellow-500/70">
                                        Azoshubel
                                    </span>
                                </h2>
                            </div>

                            <p className="text-gray-700 dark:text-gray-300 transition-all duration-500 text-xl leading-relaxed max-w-md">
                                Web Developer & Sociologist crafting
                                human-centered digital experiences.
                            </p>
                        </div>

                        {/* CENTER */}
                        <div>

                            <h3 className="text-4xl font-serif mb-8">
                                Quick Links
                            </h3>

                            <div className="flex flex-col gap-5">

                                <a
                                    href="#about"
                                    className="footer-link"
                                >
                                    About
                                </a>

                                <a
                                    href="#skills"
                                    className="footer-link"
                                >
                                    Skills
                                </a>

                                <a
                                    href="#projects"
                                    className="footer-link"
                                >
                                    Projects
                                </a>

                                <a
                                    href="#contact"
                                    className="footer-link"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div>

                            <h3 className="text-4xl font-serif mb-6">
                                Find Me Online
                            </h3>

                            <p className="text-gray-700 dark:text-gray-300 transition-all duration-500 text-lg mb-8">
                                Click any icon to visit my profile.
                            </p>

                            <div className="flex flex-wrap gap-5">

                                {socialLinks.map((item, index) => (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        key={index}
                                        className="social-icon"
                                    >
                                        {item.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM */}
                <div className="border-t border-yellow-500/70 py-8 text-center">

                    <p className="text-gray-300 text-lg flex items-center justify-center gap-2 flex-wrap">

                        © 2026 A.C. Azoshubel. Built with

                        <FaHeart
                            size={18}
                            className="text-pink-500 fill-pink-500"
                        />

                        — HTML, Tailwind & JavaScript.
                    </p>
                </div>
            </footer>

        </>
    )
}

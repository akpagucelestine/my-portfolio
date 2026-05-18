"use client"
import React from 'react'

export default function Projects() {
    const projects = [
        {
            category: "WEB APP",
            title: "Insight Dashboard",
            description:
                "A data dashboard visualizing community survey results.",
            image:
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },

        {
            category: "PLATFORM",
            title: "Community Voice",
            description:
                "A storytelling platform for grassroots organizations.",
            image:
                "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },

        {
            category: "E-COMMERCE",
            title: "Artisan Market",
            description:
                "A modern shop empowering local craft makers.",
            image:
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },

        {
            category: "RESEARCH",
            title: "Field Notes",
            description:
                "A digital field-research companion for sociologists.",
            image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },

        {
            category: "EDTECH",
            title: "LearnLoop",
            description:
                "An interactive learning hub for sociology students.",
            image:
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },

        {
            category: "BRANDING",
            title: "Studio Reverie",
            description:
                "A boutique studio site with motion-rich storytelling.",
            image:
                "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop",
            link: "https://yourprojectlink.com",
        },
    ];

    return (
        <>
            <section
                id="projects"
                className="bg-white dark:bg-[#0b1220] text-black dark:text-white py-24 transition-all duration-500"
            >
                <div className="max-w-7xl mx-auto px-6">

                    {/* TOP */}
                    <div className="text-center mb-16">

                        <p className="text-yellow-500/70 tracking-[0.3em] text-sm mb-4">
                            SELECTED WORK
                        </p>

                        <h2 className="text-5xl md:text-6xl font-serif">
                            Featured{" "}
                            <span className="text-yellow-500/70">
                                Projects
                            </span>
                        </h2>
                    </div>

                    {/* PROJECT GRID */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {projects.map((project, index) => (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={index}
                                className="project-card group"
                            >

                                {/* IMAGE */}
                                <div className="overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                </div>

                                {/* CONTENT */}
                                <div className="p-6">

                                    <p className="text-yellow-500/70 text-xs tracking-[0.25em] mb-3">
                                        {project.category}
                                    </p>

                                    <h3 className="text-3xl font-serif mb-3 group-hover:text-yellow-500/70 transition duration-300">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm transition-all duration-500">
                                        {project.description}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>


        </>
    )
}

import React, { useState, useEffect, useRef } from "react";
import styles from "./projects.module.css";
import { motion, useAnimation, useInView } from "framer-motion";
import TechChip from "../techChip/techChip";
import projectsData from "./projectsData.json";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

function Projects() {
    const smallMediaScreen = window.matchMedia("(max-width: 500px)").matches;

    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    return (
        <div className={styles.projectsSection} id="projects">
            <motion.h2
                className={styles.projectsTitle}
                ref={ref}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5 }}
            >
                Projects
            </motion.h2>

            <motion.p
                className={styles.projectsSubtitle}
                ref={ref}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5 }}
            >
                Exploring ideas and building software beyond my professional
                work.
            </motion.p>

            <motion.div
                className={styles.projectsWrapper}
                ref={ref}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5, delay: 0.25 }}
            >
                {projectsData.projectsInfo.map((project) => (
                    <article key={project.title} className={styles.projectCard}>
                        <div className={styles.projectCarousel}>
                            <Carousel
                                className={styles.carouselContainer}
                                showStatus={false}
                                interval={3500}
                                emulateTouch
                                infiniteLoop
                                autoPlay
                                showThumbs={false}
                                dynamicHeight
                                swipeable
                                showIndicators={false}
                                showArrows={!smallMediaScreen}
                            >
                                {project.imageLink.map((item, i) => {
                                    return (
                                        <img
                                            key={i}
                                            className={styles.projectImg}
                                            src={item.highRes}
                                            alt={`${project.title} screenshot ${i + 1}`}
                                        />
                                    );
                                })}
                            </Carousel>
                        </div>

                        <div className={styles.projectContent}>
                            <span className={styles.projectMeta}>
                                {project.type} · {project.projectDate}
                            </span>

                            <h3 className={styles.projectTitle}>
                                {project.title}
                            </h3>

                            <p className={styles.projectDescription}>
                                {project.description}
                            </p>

                            {project.contribution && (
                                <div className={styles.projectContribution}>
                                    <h4>My Contribution</h4>
                                    <p>{project.contribution}</p>
                                </div>
                            )}

                            {project.achievement && (
                                <p className={styles.projectAchievement}>
                                    {project.achievement}
                                </p>
                            )}

                            <div className={styles.projectTech}>
                                {project.tech.map((tech) => (
                                    <TechChip
                                        key={tech}
                                        props={{
                                            tech,
                                            backColor: "#f5f5dc",
                                        }}
                                    />
                                ))}
                            </div>

                            {project.links?.length > 0 && (
                                <div className={styles.projectLinks}>
                                    {project.links.map((link) => (
                                        <a
                                            key={link.url}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </motion.div>
        </div>
    );
}

export default Projects;

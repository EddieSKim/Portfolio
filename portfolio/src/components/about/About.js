import React, { useEffect, useRef } from "react";
import styles from "./About.module.css";
import { motion, useAnimation, useInView } from "framer-motion";
import TechChip from "../techChip/techChip";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import AccessibilityNewOutlinedIcon from "@mui/icons-material/AccessibilityNewOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";

const aboutHighlights = [
    {
        icon: LayersOutlinedIcon,
        title: "Full-stack mindset",
        description:
            "Connecting thoughtful interfaces with reliable backend systems.",
    },
    {
        icon: AccessibilityNewOutlinedIcon,
        title: "User-focused engineering",
        description:
            "Building intuitive, accessible experiences with real users in mind.",
    },
    {
        icon: LightbulbOutlinedIcon,
        title: "Continuous learning",
        description:
            "Embracing new challenges, technologies, and better ways to build.",
    },
    {
        icon: TerminalOutlinedIcon,
        title: "End-to-end ownership",
        description:
            "Taking ideas from technical investigation to production release.",
    },
];

const technicalToolkit = [
    {
        title: "Frontend",
        icon: CodeOutlinedIcon,
        technologies: [
            "JavaScript",
            "TypeScript",
            "Vue.js",
            "React",
            "Next.js",
            "LWC",
            "HTML",
            "CSS",
            "SCSS",
            "Material UI",
        ],
    },
    {
        title: "Backend & Databases",
        icon: StorageOutlinedIcon,
        technologies: [
            "Ruby on Rails",
            "Java",
            "Node.js",
            "Express.js",
            "GraphQL",
            "REST APIs",
            "MySQL",
            "Apex",
            "SOQL",
        ],
    },
    {
        title: "Engineering & Quality",
        icon: BuildOutlinedIcon,
        technologies: [
            "Git",
            "GitHub",
            "Jira",
            "Datadog",
            "LaunchDarkly",
            "Stylelint",
            "Unit Testing",
            "E2E Testing",
        ],
    },
    {
        title: "AI-Assisted Development",
        icon: AutoAwesomeOutlinedIcon,
        technologies: ["Claude", "Devin AI", "Cursor"],
    },
];

function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    return (
        <div className={styles.aboutSection} id="about">
            <motion.h2
                ref={ref}
                className={styles.aboutTitle}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5 }}
            >
                About Me
            </motion.h2>
            <motion.div
                ref={ref}
                className={styles.contentBody}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.75, delay: 0.25 }}
            >
                <div className={styles.aboutContent}>
                    <div className={styles.bodyText}>
                        <p>
                            I'm a full-stack software developer based in
                            Calgary, Alberta, who enjoys understanding how
                            things work and finding ways to make them better.
                        </p>
                        <p>
                            Working across different products and engineering
                            teams has given me a broad perspective on software
                            development. From building reusable components to
                            delivering full-stack features, I've learned to
                            approach problems with both the end user and the
                            underlying system in mind. I particularly enjoy
                            taking an idea and seeing it evolve into something
                            people actually use.
                        </p>
                        <p>
                            What excites me about software development is that
                            there's always something new to learn. I enjoy
                            tackling unfamiliar problems, exploring different
                            solutions, and collaborating with others to build
                            software that is intuitive, accessible, and
                            maintainable.
                        </p>
                        <p>
                            I believe becoming a better developer isn't just
                            about learning more technologies. It's about asking
                            better questions, making thoughtful decisions, and
                            continuously improving how we build software.
                        </p>
                    </div>
                    <div>
                        <div className={styles.aboutHighlights}>
                            {aboutHighlights.map((highlight) => {
                                const HighlightIcon = highlight.icon;

                                return (
                                    <div
                                        key={highlight.title}
                                        className={styles.highlightCard}
                                    >
                                        <HighlightIcon
                                            className={styles.highlightIcon}
                                        />
                                        <div
                                            className={styles.highlightContent}
                                        >
                                            <h4>{highlight.title}</h4>
                                            <p>{highlight.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                <motion.div
                    className={styles.toolkitSection}
                    ref={ref}
                    variants={{
                        hidden: { opacity: 0, y: 100 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    initial="hidden"
                    animate={mainControls}
                    transition={{ duration: 0.75, delay: 0.5 }}
                >
                    <h3 className={styles.toolkitTitle}>Technical Toolkit</h3>
                    <p className={styles.toolkitDescription}>
                        A collection of technologies and tools I've worked with
                        throughout my professional and personal development
                        journey.
                    </p>

                    <div className={styles.toolkitWrapper}>
                        {technicalToolkit.map((category) => {
                            const CategoryIcon = category.icon;

                            return (
                                <div
                                    key={category.title}
                                    className={styles.toolkitCategory}
                                >
                                    <div className={styles.categoryHeading}>
                                        <CategoryIcon
                                            className={styles.categoryIcon}
                                        />
                                        <h4>{category.title}</h4>
                                    </div>

                                    <div className={styles.toolkitChips}>
                                        {category.technologies.map((tech) => (
                                            <TechChip
                                                key={tech}
                                                props={{
                                                    tech: tech,
                                                    backColor: "#f5f5dc",
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

export default About;

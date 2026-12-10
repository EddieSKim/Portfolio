import React, { useState, useRef, useEffect } from "react";
import { Tabs, Tab, useMediaQuery } from "@mui/material";
import { motion, useAnimation, useInView } from "framer-motion";
import styles from "./Work.module.css";
import TechChip from "../techChip/techChip";
import workData from "./workData.json";

function Work() {
    const [tabValue, setTabValue] = useState(0);
    const smallMediaScreen = useMediaQuery("(max-width: 500px)");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const mainControls = useAnimation();

    const handleTabChange = (event, value) => {
        setTabValue(value);
    };

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    return (
        <div className={styles.workSection} id="work">
            <motion.h2
                className={styles.workTitle}
                ref={ref}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5 }}
            >
                Experience
            </motion.h2>
            <motion.div
                className={styles.workWrapper}
                ref={ref}
                variants={{
                    hidden: { opacity: 0, y: 100 },
                    visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.75, delay: 0.25 }}
            >
                <Tabs
                    className={styles.companyTabs}
                    textColor="inherit"
                    orientation={smallMediaScreen ? "horizontal" : "vertical"}
                    variant={smallMediaScreen ? "scrollable" : "standard"}
                    scrollButtons={false}
                    value={tabValue}
                    onChange={handleTabChange}
                    aria-label="Work experience"
                >
                    {workData.workExperience.map((experience, index) => (
                        <Tab
                            key={experience.company}
                            className={styles.companyTab}
                            label={experience.company}
                        />
                    ))}
                </Tabs>
                {workData.workExperience.map(
                    (experience, index) =>
                        tabValue === index && (
                            <div className={styles.experienceCtn} index={index}>
                                <h3 className={styles.experienceTitle}>
                                    {experience.title}
                                </h3>
                                <span className={styles.experienceInfo}>
                                    {experience.date}
                                </span>
                                <div className={styles.experienceDescription}>
                                    {experience.description.overview}
                                </div>
                                <div className={styles.experienceHighlights}>
                                    <h4 className={styles.highlightsTitle}>
                                        Highlights
                                    </h4>

                                    {experience.description.highlights.map(
                                        (highlight) => (
                                            <div
                                                key={highlight.title}
                                                className={
                                                    styles.experienceHighlight
                                                }
                                            >
                                                <h5>{highlight.title}</h5>
                                                <p>{highlight.description}</p>
                                            </div>
                                        ),
                                    )}
                                </div>
                                <div className={styles.experienceWrapper}>
                                    <h4 className={styles.techTitle}>
                                        Technologies & Tools
                                    </h4>
                                    <div className={styles.techCtn}>
                                        {experience.tech.map((tech, index) => {
                                            return (
                                                <TechChip
                                                    key={index}
                                                    props={{
                                                        tech: tech,
                                                        backColor: "#ffffff",
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        ),
                )}
            </motion.div>
        </div>
    );
}

export default Work;

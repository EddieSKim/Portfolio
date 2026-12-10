import React from "react";
import { Button, IconButton } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { motion } from "framer-motion";
import styles from "./Contacts.module.css";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

function Contacts() {
    return (
        <section className={styles.contactSection} id="contacts">
            <motion.div
                className={styles.contactsWrapper}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <motion.h2
                    className={styles.contactHeader}
                    variants={itemVariants}
                >
                    Get In Touch
                </motion.h2>

                <motion.h3
                    className={styles.contactHeadline}
                    variants={itemVariants}
                >
                    Let's build something together.
                </motion.h3>

                <motion.p
                    className={styles.contactsContent}
                    variants={itemVariants}
                >
                    I'm currently exploring new software development
                    opportunities and would love to connect. Whether you have an
                    opportunity in mind or just want to say hello, feel free to
                    reach out!
                </motion.p>

                <motion.div variants={itemVariants}>
                    <Button
                        variant="contained"
                        disableElevation
                        startIcon={<EmailIcon />}
                        className={styles.emailBtn}
                        href="mailto:eddie.s.kim11@gmail.com"
                    >
                        Say Hello
                    </Button>
                </motion.div>

                <motion.div
                    className={styles.contactSocials}
                    variants={itemVariants}
                >
                    <IconButton
                        href="https://www.linkedin.com/in/eddie-kim-0388231b5/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className={styles.socialsBtn}
                    >
                        <LinkedInIcon fontSize="large" />
                    </IconButton>

                    <IconButton
                        href="https://github.com/EddieSKim"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className={styles.socialsBtn}
                    >
                        <GitHubIcon fontSize="large" />
                    </IconButton>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default Contacts;

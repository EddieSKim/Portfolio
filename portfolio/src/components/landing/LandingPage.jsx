import React from "react";
import BannerLogo from "./bannerLogo";
import styles from "./LandingPage.module.css";
import { Icon, IconButton, Button } from "@mui/material";
import FmdGoodOutlinedIcon from "@mui/icons-material/FmdGoodOutlined";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

function LandingPage() {
    return (
        <div className={styles.landingContainer} id="banner">
            <div className={styles.landingWrapper}>
                <div className={styles.landingContent}>
                    <span className={styles.landingIntro}>
                        HEY, I'M EDDIE KIM
                    </span>
                    <span className={styles.landingHeadline}>
                        Building software that makes a difference
                    </span>
                    <span className={styles.landingProfTitle}>
                        Full-Stack Software Developer
                    </span>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <Icon
                            component={FmdGoodOutlinedIcon}
                            fontSize="small"
                        />
                        <span className={styles.landingLocation}>
                            Calgary, Alberta, Canada
                        </span>
                    </div>
                    <div className={styles.landingSocials}>
                        <IconButton
                            sx={{ color: "black" }}
                            href={`mailto:eddie.s.kim11@gmail.com`}
                        >
                            <EmailIcon fontSize="large" />
                        </IconButton>
                        <IconButton
                            sx={{ color: "black" }}
                            href="https://www.linkedin.com/in/eddie-kim-0388231b5/"
                            target="_blank"
                        >
                            <LinkedInIcon fontSize="large" />
                        </IconButton>
                        <IconButton
                            sx={{ color: "black" }}
                            href="https://github.com/EddieSKim"
                            target="_blank"
                        >
                            <GitHubIcon fontSize="large" />
                        </IconButton>
                    </div>
                </div>
                <div className={styles.landingImage}>
                    <BannerLogo />
                </div>
            </div>
            <Button href="#about" className={styles.discoverMore} disableRipple>
                Discover more
                <KeyboardArrowDownRoundedIcon
                    className={styles.discoverMoreIcon}
                />
            </Button>
        </div>
    );
}

export default LandingPage;

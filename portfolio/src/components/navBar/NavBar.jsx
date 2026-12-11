import { useState } from "react";
import { Link } from "react-scroll";
import {
    AppBar,
    Toolbar,
    Drawer,
    IconButton,
    useMediaQuery,
} from "@mui/material";

import PortraitIcon from "@mui/icons-material/Portrait";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import LaptopIcon from "@mui/icons-material/Laptop";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

import logoIcon from "../../images/logo.png";
import styles from "./NavBar.module.css";

const navItems = [
    {
        label: "About",
        target: "about",
        icon: PortraitIcon,
    },
    {
        label: "Experience",
        target: "work",
        icon: LaptopIcon,
    },
    {
        label: "Projects",
        target: "projects",
        icon: AssignmentIcon,
    },
    {
        label: "Contact",
        target: "contacts",
        icon: PermContactCalendarIcon,
    },
];

function NavBar() {
    const isMobile = useMediaQuery("(max-width: 700px)");
    const [navIsOpen, setNavIsOpen] = useState(false);

    const openMenu = () => setNavIsOpen(true);
    const closeMenu = () => setNavIsOpen(false);

    return (
        <>
            <AppBar position="fixed" className={styles.navBar}>
                <Toolbar disableGutters className={styles.navContainer}>
                    <Link
                        to="banner"
                        smooth
                        duration={300}
                        className={styles.logoLink}
                        onClick={closeMenu}
                        href="#banner"
                        aria-label="Go to homepage"
                    >
                        <img
                            src={logoIcon}
                            alt="Eddie Kim"
                            className={styles.logo}
                        />
                    </Link>

                    {isMobile ? (
                        <IconButton
                            className={styles.menuButton}
                            onClick={openMenu}
                            aria-label="Open navigation menu"
                            aria-expanded={navIsOpen}
                        >
                            <MenuIcon />
                        </IconButton>
                    ) : (
                        <nav
                            className={styles.navWrapper}
                            aria-label="Main navigation"
                        >
                            {navItems.map(({ label, target }) => (
                                <Link
                                    key={target}
                                    to={target}
                                    href={`#${target}`}
                                    smooth
                                    duration={300}
                                    offset={-64}
                                    className={styles.navLink}
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    )}
                </Toolbar>
            </AppBar>

            <Drawer
                open={navIsOpen && isMobile}
                anchor="right"
                onClose={closeMenu}
                PaperProps={{
                    className: styles.drawerPaper,
                }}
            >
                <div className={styles.drawerHeader}>
                    <span>Navigation</span>

                    <IconButton
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                    >
                        <CloseIcon />
                    </IconButton>
                </div>

                <nav
                    className={styles.drawerNav}
                    aria-label="Mobile navigation"
                >
                    {navItems.map(({ label, target, icon: Icon }) => (
                        <Link
                            key={target}
                            to={target}
                            href={`#${target}`}
                            smooth
                            spy
                            duration={300}
                            offset={-64}
                            onClick={closeMenu}
                            className={styles.drawerLink}
                            activeClass={styles.activeDrawerLink}
                        >
                            <Icon fontSize="small" />
                            <span>{label}</span>
                        </Link>
                    ))}
                </nav>

                <div className={styles.drawerSocials}>
                    <IconButton
                        href="mailto:eddie.s.kim11@gmail.com"
                        aria-label="Email"
                    >
                        <EmailIcon />
                    </IconButton>

                    <IconButton
                        href="https://www.linkedin.com/in/eddie-kim-0388231b5/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <LinkedInIcon />
                    </IconButton>

                    <IconButton
                        href="https://github.com/EddieSKim"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <GitHubIcon />
                    </IconButton>
                </div>
            </Drawer>
        </>
    );
}

export default NavBar;

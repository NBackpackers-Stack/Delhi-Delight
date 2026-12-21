"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blogs", href: "/blogs" },
];

export default function Navbar() {
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isScrollingDown, setIsScrollingDown] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const direction = latest > lastScrollY ? "down" : "up";

        // Threshold to start the "floating" effect
        const threshold = 80;

        if (latest > threshold) {
            setIsScrolled(true);
            if (direction === "down") {
                setIsScrollingDown(true);
            } else {
                setIsScrollingDown(false);
            }
        } else {
            setIsScrolled(false);
            setIsScrollingDown(false);
        }

        setLastScrollY(latest);
    });

    return (
        <div
            className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 transition-all duration-300 pointer-events-none"
            onKeyDown={(event) => {
                if (event.key === "Escape" && mobileMenuOpen) {
                    setMobileMenuOpen(false);
                    menuButton.current?.focus();
                }
            }}
        >
            <motion.nav
                aria-label="Main navigation"
                layout
                initial={{ y: -100, opacity: 0 }}
                animate={{
                    y: 0,
                    opacity: 1,
                    width: isScrollingDown ? "auto" : "100%",
                    height: isScrollingDown ? "52px" : "72px",
                    borderRadius: isScrollingDown ? "9999px" : "24px",
                    backgroundColor: isScrolled
                        ? "rgba(255, 255, 255, 0.85)"
                        : "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(12px)",
                    border: "2px solid #1e1b4b",
                    boxShadow: isScrolled
                        ? "4px 4px 0px 0px #1e1b4b"
                        : "none",
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 1,
                }}
                className="pointer-events-auto flex max-w-7xl items-center justify-between px-1 md:px-2 overflow-hidden text-[#1e1b4b] border"
            >
                {/* LOGO SECTION */}
                <AnimatePresence mode="popLayout">
                    {!isScrollingDown && (
                        <motion.div
                            layout
                            key="logo"
                            initial={{ opacity: 0, x: -20, width: 0 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                width: "auto",
                                transition: {
                                    type: "spring", stiffness: 300, damping: 25,
                                    opacity: { duration: 0.2 }
                                }
                            }}
                            exit={{
                                opacity: 0,
                                x: -20,
                                width: 0,
                                transition: { duration: 0.2, ease: "easeInOut" }
                            }}
                            className="flex items-center gap-3 shrink-0 ml-4 md:ml-6 overflow-visible whitespace-nowrap"
                        >
                            <motion.div
                                whileHover={{ rotate: 15, scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="bg-[#FFFFFF] p-2 rounded-xl text-[#1e1b4b] shadow-[2px_2px_0px_0px_#1e1b4b] border-2 border-[#1e1b4b] cursor-pointer shrink-0"
                            >
                                <Image
                                    src="/logo.webp"
                                    width={32}
                                    height={32}
                                    alt="Delhi Delight"
                                    className="w-8 h-8 object-contain"
                                />
                            </motion.div>
                            <span className="text-xl font-black tracking-tighter text-[#00703C] hidden sm:max-md:block lg:block">
                                DELHI <span className="text-[#4ACF50] text-shadow-sm">DELIGHT</span>
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* NAV LINKS (Always visible, but layout shifts) */}
                <motion.div
                    layout
                    className={`flex items-center h-full px-3 lg:px-4 ${isScrollingDown ? 'justify-center mx-auto' : 'gap-2'}`}
                >
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <motion.div
                                layout
                                key={link.name}
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <Link
                                    href={link.href}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                    className="block rounded-full px-2.5 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-emerald-50 hover:text-emerald-800 aria-[current=page]:bg-emerald-100 aria-[current=page]:text-emerald-900 lg:px-4"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <motion.button
                        ref={menuButton}
                        type="button"
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="rounded-full p-2 text-emerald-800 transition-colors hover:bg-emerald-50 md:hidden"
                        onClick={() => setMobileMenuOpen(open => !open)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </motion.button>
                </motion.div>

                {/* GET STARTED BUTTON */}
                <AnimatePresence mode="popLayout">
                    {!isScrollingDown && (
                        <motion.div
                            layout
                            key="cta"
                            initial={{ opacity: 0, x: 20, width: 0 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                width: "auto",
                                transition: {
                                    type: "spring", stiffness: 300, damping: 25,
                                    opacity: { duration: 0.2 }
                                }
                            }}
                            exit={{
                                opacity: 0,
                                x: 20,
                                width: 0,
                                transition: { duration: 0.2, ease: "easeInOut" }
                            }}
                            className="mr-3 hidden shrink-0 overflow-hidden whitespace-nowrap md:block lg:mr-6"
                        >
                            <motion.a
                                href="https://wa.me/919811228623"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, boxShadow: "4px 4px 0px 0px #1e1b4b" }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-block text-center bg-[#E91E63] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#D81B60] transition-all font-mono border-2 border-[#1e1b4b] shadow-[2px_2px_0px_0px_#1e1b4b]"
                            >
                                WhatsApp
                            </motion.a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.nav
                        id="mobile-navigation"
                        aria-label="Mobile navigation"
                        initial={{ opacity: 0, y: -20, scale: 0.9, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -20, scale: 0.9, filter: "blur(10px)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="pointer-events-auto fixed top-24 right-4 left-4 flex max-h-[calc(100dvh-7rem)] flex-col gap-5 overflow-y-auto rounded-3xl border border-emerald-100 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 15 }}
                                >
                                    <Link
                                        href={link.href}
                                        aria-current={pathname === link.href ? "page" : undefined}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block rounded-xl px-3 py-2 text-xl font-bold text-[#1e1b4b] transition-colors hover:bg-emerald-50 hover:text-emerald-800 aria-[current=page]:bg-emerald-100 aria-[current=page]:text-emerald-900"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                        <div className="h-px bg-emerald-100 w-full" />
                        <motion.a
                            href="https://wa.me/919811228623"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-block text-center w-full bg-[#4ACF50] text-[#1e1b4b] py-5 rounded-2xl font-black text-lg shadow-[4px_4px_0px_0px_#1e1b4b] border-2 border-[#1e1b4b] transition-all"
                        >
                            WhatsApp
                        </motion.a>
                    </motion.nav>
                )}
            </AnimatePresence>
        </div>
    );
}

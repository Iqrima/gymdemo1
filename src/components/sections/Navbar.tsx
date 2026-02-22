"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Machinery", href: "#machinery" },
    { name: "Trainers", href: "#trainers" },
    { name: "Pricing", href: "#pricing" },
    { name: "Store", href: "#supplements" },
    { name: "BMI", href: "#bmi" },
    { name: "Reviews", href: "#reviews" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md border-b border-zinc-900 py-3 shadow-2xl" : "bg-transparent py-6"
                    }`}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <a href="#home" className="flex items-center gap-2 text-2xl font-extrabold uppercase tracking-tight text-white group">
                        <span className="text-red-600 group-hover:scale-110 transition-transform"><Dumbbell size={32} /></span>
                        Iron<span className="text-zinc-400">Forge</span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-wider text-zinc-300">
                            {links.map((link) => (
                                <a key={link.name} href={link.href} className="hover:text-red-600 transition-colors">
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <Button
                            className="bg-red-600 hover:bg-red-700 text-white rounded-none uppercase font-bold tracking-widest px-6"
                            onClick={() => document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Free Trial
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={32} /> : <Menu size={32} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-black pt-24 px-6 lg:hidden"
                    >
                        <div className="flex flex-col gap-6 text-2xl font-bold uppercase tracking-wider text-center">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-zinc-300 hover:text-red-600 transition-colors py-4 border-b border-zinc-900"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Button
                                className="bg-red-600 hover:bg-red-700 text-white rounded-none uppercase font-bold tracking-widest h-14 mt-8"
                                onClick={() => {
                                    setIsOpen(false);
                                    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                Start Free Trial
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/70 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
                    alt="Gym Background"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container relative z-20 px-4 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <motion.h1
                        className="text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        Iron Forge <span className="text-red-600 drop-shadow-lg">Fitness</span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-3xl font-light text-zinc-300 italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        "Build Strength. Build Discipline."
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        <Button size="lg" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-none uppercase font-bold tracking-wider transform transition-transform hover:scale-105" onClick={() => document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" })}>
                            Start Free Trial
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto border-red-600 text-red-600 hover:bg-red-600/10 px-8 py-6 text-lg rounded-none uppercase font-bold tracking-wider" onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>
                            View Packages
                        </Button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </section>
    );
}

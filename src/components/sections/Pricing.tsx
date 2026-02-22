"use client";

import { motion } from "framer-motion";
import { packages } from "@/data/mockData";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-black relative">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Membership <span className="text-red-600">Packages</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15, duration: 0.6 }}
                            className={`relative bg-zinc-900 border ${pkg.popular ? "border-red-600 md:-translate-y-4 shadow-[0_0_30px_rgba(220,38,38,0.2)] md:h-[600px]" : "border-zinc-800 h-[550px]"
                                } p-8 flex flex-col`}
                        >
                            {pkg.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white px-4 py-1 text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                                    Most Popular
                                </div>
                            )}

                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold uppercase mb-4">{pkg.name}</h3>
                                <div className="text-4xl font-extrabold text-white">{pkg.price.split('/')[0]}<span className="text-xl text-zinc-400 font-medium">/{pkg.price.split('/')[1]}</span></div>
                            </div>

                            <div className="flex-grow space-y-4">
                                {pkg.features.map((feature, i) => (
                                    <div key={i} className="flex items-start text-zinc-300">
                                        <Check className="w-5 h-5 mr-3 text-red-600 shrink-0 mt-0.5" />
                                        <span className="leading-tight">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Button
                                className={`w-full py-6 text-lg uppercase font-bold tracking-wider rounded-none mt-8 transition-transform hover:scale-105 ${pkg.popular ? "bg-red-600 hover:bg-red-700 text-white" : "bg-white text-black hover:bg-zinc-200"
                                    }`}
                                onClick={() => document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" })}
                            >
                                Join Now
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Enquiry() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        goal: "weight-loss",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Enquiry Form Submitted:", formData);
        alert("Thank you! Your enquiry has been received. We will contact you shortly.");
        setFormData({ name: "", phone: "", email: "", goal: "weight-loss", message: "" });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <section id="enquiry" className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/5 transform skew-x-[-20deg] translate-x-32" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row bg-black border border-zinc-800 shadow-2xl">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:w-1/2 p-12 bg-red-600 flex flex-col justify-center text-white"
                    >
                        <h2 className="text-4xl font-extrabold uppercase mb-6 leading-tight">Ready To Drop <br /> Excuses?</h2>
                        <p className="text-red-100 text-lg mb-8">
                            Book a free trial or consultation call today. Let our experts forge your ideal physique.
                        </p>
                        <ul className="space-y-4 font-bold text-sm tracking-wider uppercase">
                            <li className="flex items-center">✓ 1 Free PT Session</li>
                            <li className="flex items-center">✓ Free BMI Checkup</li>
                            <li className="flex items-center">✓ Nutrition Guide</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:w-1/2 p-12"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <h3 className="text-2xl font-bold uppercase mb-8">Enquiry Form</h3>

                            <div className="space-y-2">
                                <Input
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Full Name"
                                    className="bg-zinc-900 border-zinc-800 rounded-none h-12 focus-visible:ring-red-600"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Phone"
                                        className="bg-zinc-900 border-zinc-800 rounded-none h-12 focus-visible:ring-red-600"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email"
                                        className="bg-zinc-900 border-zinc-800 rounded-none h-12 focus-visible:ring-red-600"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <select
                                    id="goal"
                                    value={formData.goal}
                                    onChange={handleChange as any}
                                    className="w-full bg-zinc-900 border border-zinc-800 rounded-none h-12 px-3 text-sm focus-visible:ring-red-600 outline-none text-white appearance-none"
                                    required
                                    suppressHydrationWarning
                                >
                                    <option value="weight-loss">Weight / Fat Loss</option>
                                    <option value="muscle-gain">Muscle Gain</option>
                                    <option value="strength">Strength & Conditioning</option>
                                    <option value="general-fitness">General Fitness</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <Textarea
                                    id="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message / specific requirements"
                                    className="bg-zinc-900 border-zinc-800 rounded-none min-h-[100px] focus-visible:ring-red-600 resize-none pt-4"
                                />
                            </div>

                            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white rounded-none h-14 font-bold uppercase tracking-widest mt-4">
                                Submit Enquiry
                            </Button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

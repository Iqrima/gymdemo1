"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function BMICalculator() {
    const [height, setHeight] = useState<string>("");
    const [weight, setWeight] = useState<string>("");
    const [bmi, setBmi] = useState<number | null>(null);
    const [category, setCategory] = useState<string>("");

    const calculateBMI = (e: React.FormEvent) => {
        e.preventDefault();
        const h = parseFloat(height) / 100; // cm to meters
        const w = parseFloat(weight);

        if (h > 0 && w > 0) {
            const calcBmi = w / (h * h);
            setBmi(calcBmi);

            if (calcBmi < 18.5) setCategory("Underweight");
            else if (calcBmi < 24.9) setCategory("Normal Weight");
            else if (calcBmi < 29.9) setCategory("Overweight");
            else setCategory("Obese");
        }
    };

    return (
        <section id="bmi" className="py-24 bg-black relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1920')", backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }}>
            <div className="absolute inset-0 bg-black/80" />
            <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-1/2"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">Calculate Your <span className="text-red-600">BMI</span></h2>
                    <p className="text-zinc-300 text-lg mb-8 leading-relaxed">
                        Body Mass Index (BMI) is a measure of body fat based on height and weight. Knowing your BMI can help you understand your current body composition and set realistic fitness goals.
                    </p>
                    <ul className="space-y-4 text-zinc-400">
                        <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Underweight</span> <span>&lt; 18.5</span></li>
                        <li className="flex justify-between border-b border-zinc-800 pb-2 text-white font-bold"><span>Normal Weight</span> <span>18.5 - 24.9</span></li>
                        <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Overweight</span> <span>25.0 - 29.9</span></li>
                        <li className="flex justify-between pb-2 text-red-600"><span>Obese</span> <span>&gt; 30.0</span></li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-1/2"
                >
                    <div className="bg-zinc-900 border border-zinc-800 p-8">
                        <h3 className="text-2xl font-bold uppercase mb-6 text-center">BMI Calculator</h3>
                        <form onSubmit={calculateBMI} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="height" className="text-zinc-400 uppercase text-xs tracking-wider">Height (cm)</Label>
                                <Input
                                    id="height"
                                    type="number"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                    placeholder="e.g. 175"
                                    className="bg-black border-zinc-800 rounded-none h-12 focus-visible:ring-red-600 text-white"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="weight" className="text-zinc-400 uppercase text-xs tracking-wider">Weight (kg)</Label>
                                <Input
                                    id="weight"
                                    type="number"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="e.g. 70"
                                    className="bg-black border-zinc-800 rounded-none h-12 focus-visible:ring-red-600 text-white"
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white rounded-none h-12 font-bold uppercase tracking-wider">
                                Calculate Now
                            </Button>
                        </form>

                        {bmi !== null && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-8 p-6 bg-black border border-zinc-800 text-center"
                            >
                                <div className="text-sm uppercase text-zinc-400 tracking-widest mb-2">Your BMI Is</div>
                                <div className="text-5xl font-extrabold text-white mb-2">{bmi.toFixed(1)}</div>
                                <div className={`text-xl font-bold uppercase ${category === 'Normal Weight' ? 'text-green-500' : 'text-red-500'}`}>
                                    {category}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

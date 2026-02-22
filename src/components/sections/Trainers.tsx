"use client";

import { motion } from "framer-motion";
import { trainers } from "@/data/mockData";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Award, Clock } from "lucide-react";

export default function Trainers() {
    return (
        <section id="trainers" className="py-24 bg-black">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Expert <span className="text-red-600">Trainers</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {trainers.map((trainer, idx) => (
                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15, duration: 0.6 }}
                        >
                            <Card className="bg-zinc-900 border-zinc-800 rounded-none overflow-hidden h-full">
                                <div className="relative h-80 overflow-hidden">
                                    <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-900 to-transparent h-24" />
                                </div>
                                <CardHeader className="-mt-10 relative z-10 px-6 pb-2">
                                    <h3 className="text-2xl font-bold uppercase">{trainer.name}</h3>
                                    <p className="text-red-600 font-medium">{trainer.spec}</p>
                                </CardHeader>
                                <CardContent className="px-6 pb-6 space-y-4">
                                    <p className="text-sm text-zinc-400">{trainer.bio}</p>

                                    <div className="space-y-2 pt-4 border-t border-zinc-800">
                                        <div className="flex items-center text-sm text-zinc-300">
                                            <Clock className="w-4 h-4 mr-2 text-red-600" />
                                            {trainer.exp} Experience
                                        </div>
                                        <div className="flex items-start text-sm text-zinc-300">
                                            <Award className="w-4 h-4 mr-2 mt-0.5 text-red-600 shrink-0" />
                                            <div className="flex flex-wrap gap-1">
                                                {trainer.certs.map(c => (
                                                    <span key={c} className="bg-zinc-800 px-2 py-0.5 rounded-sm text-xs">{c}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

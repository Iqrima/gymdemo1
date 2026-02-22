"use client";

import { motion } from "framer-motion";
import { transformations } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";

export default function Transformations() {
    return (
        <section id="transformations" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight"><span className="text-red-600">Transformations</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                    <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">Real people, real results. See what dedication and the right guidance can achieve.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {transformations.map((trans, idx) => (
                        <motion.div
                            key={trans.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                            className="relative group"
                        >
                            <Card className="bg-zinc-900 border-none rounded-none overflow-hidden h-[400px]">
                                <img
                                    src={trans.image}
                                    alt={trans.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                                <CardContent className="absolute bottom-0 w-full p-6 text-center">
                                    <h3 className="text-2xl font-bold uppercase text-white">{trans.name}</h3>
                                    <div className="mt-2 inline-block bg-red-600 text-white font-bold py-1 px-4 text-sm tracking-wider uppercase">
                                        {trans.result}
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

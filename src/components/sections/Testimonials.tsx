"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/mockData";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
    return (
        <section id="reviews" className="py-24 bg-black">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Client <span className="text-red-600">Reviews</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 content-center">
                    {testimonials.map((review, idx) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                            <Card className="bg-zinc-900/50 border-zinc-800 rounded-none h-full hover:border-red-600/50 transition-colors">
                                <CardContent className="p-8 flex flex-col h-full">
                                    <div className="flex text-red-600 mb-6 gap-1">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-current" />
                                        ))}
                                    </div>
                                    <p className="text-zinc-300 italic flex-grow mb-6 text-lg leading-relaxed">
                                        "{review.review}"
                                    </p>
                                    <div className="border-t border-zinc-800 pt-6">
                                        <h4 className="font-bold text-white uppercase tracking-wider">{review.name}</h4>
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

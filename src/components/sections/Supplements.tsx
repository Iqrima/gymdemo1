"use client";

import { motion } from "framer-motion";
import { supplements } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function Supplements() {
    const handleOrder = (msg: string) => {
        const phone = "919999999999";
        const text = encodeURIComponent(`I want to order ${msg}`);
        window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
    };

    return (
        <section id="supplements" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Pro <span className="text-red-600">Supplements</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                    <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">100% Authentic and verified sports nutrition, available directly at the front desk or via Whatsapp delivery.</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {supplements.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                            <Card className="bg-zinc-900 border-zinc-800 rounded-none overflow-hidden group h-full flex flex-col">
                                <div className="relative h-64 bg-white overflow-hidden p-6 flex items-center justify-center">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 m-4 uppercase">
                                        Verified
                                    </div>
                                </div>
                                <CardContent className="p-6 flex flex-col flex-grow text-center">
                                    <h3 className="text-lg font-bold uppercase mb-2 min-h-[56px] line-clamp-2">{item.name}</h3>
                                    <p className="text-2xl font-extrabold text-red-600 mb-6">{item.price}</p>

                                    <div className="mt-auto">
                                        <Button
                                            onClick={() => handleOrder(item.message)}
                                            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white rounded-none uppercase font-bold text-xs"
                                        >
                                            <MessageCircle className="w-4 h-4 mr-2" />
                                            Order on WhatsApp
                                        </Button>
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

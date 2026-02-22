"use client";

import { motion } from "framer-motion";
import { services } from "@/data/mockData";
import { Flame, Dumbbell, UserCircle, Users, Activity, Utensils } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap: Record<string, React.ElementType> = {
    Flame,
    Dumbbell,
    UserCircle,
    Users,
    Activity,
    Utensils,
};

export default function Services() {
    return (
        <section id="services" className="py-24 bg-black relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Our <span className="text-red-600">Services</span></h2>
                    <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
                    <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">Goal-oriented programs designed to push your limits and achieve the results you desire.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => {
                        const Icon = iconMap[service.icon];
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10 }}
                            >
                                <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm hover:border-red-600/50 transition-colors h-full rounded-none">
                                    <CardHeader>
                                        <div className="w-14 h-14 bg-red-600/10 flex items-center justify-center rounded-sm mb-4">
                                            {Icon && <Icon className="w-8 h-8 text-red-600" />}
                                        </div>
                                        <CardTitle className="text-xl font-bold uppercase">{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-zinc-400">{service.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

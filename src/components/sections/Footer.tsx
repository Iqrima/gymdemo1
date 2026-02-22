"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-zinc-900 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    <div className="md:col-span-1 border-l-2 border-red-600 pl-6 h-fit">
                        <h3 className="text-2xl font-extrabold uppercase tracking-tight mb-4">Iron Forge <span className="text-red-600">Fitness</span></h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            Premium commercial gym facility offering world-class equipment, personal training, and a community built on discipline.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-red-600 transition-colors">
                                <Instagram className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-red-600 transition-colors">
                                <Facebook className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-red-600 transition-colors">
                                <Youtube className="w-5 h-5 text-white" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-zinc-400 text-sm">
                            <li><a href="#about" className="hover:text-red-600 transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-red-600 transition-colors">Services</a></li>
                            <li><a href="#machinery" className="hover:text-red-600 transition-colors">Machinery</a></li>
                            <li><a href="#trainers" className="hover:text-red-600 transition-colors">Trainers</a></li>
                            <li><a href="#pricing" className="hover:text-red-600 transition-colors">Packages</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white uppercase tracking-wider mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-zinc-400 text-sm leading-relaxed">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 mr-3 text-red-600 shrink-0 mt-0.5" />
                                <span>Level 3, Apex Tower, Baner Road, Pune, Maharashtra 411045</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 mr-3 text-red-600 shrink-0" />
                                <span>+91 99999 99999</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 mr-3 text-red-600 shrink-0" />
                                <span>contact@ironforgefitness.com</span>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="font-bold text-white uppercase tracking-wider mb-6">Location</h4>
                        <div className="w-full h-40 bg-zinc-900 border border-zinc-800 relative group overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3782.26120459021!2d73.773822!3d18.562254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMzJzQ0LjEiTiA3M8KwNDYnMjUuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                className="absolute inset-0"
                                title="Google Maps Location"
                            ></iframe>
                        </div>
                    </div>

                </div>

                <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500 uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Iron Forge Fitness. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

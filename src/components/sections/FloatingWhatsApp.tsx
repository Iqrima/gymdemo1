"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
    const handleClick = () => {
        const text = encodeURIComponent("Hello! I want to enquire about gym memberships.");
        window.open(`https://wa.me/919999999999?text=${text}`, "_blank");
    };

    return (
        <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-colors group flex items-center justify-center"
            onClick={handleClick}
            aria-label="Contact on WhatsApp"
        >
            <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </motion.button>
    );
}

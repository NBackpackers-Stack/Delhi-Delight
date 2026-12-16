"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
    {
        name: "City University",
        logo: "/ITS_Muradnagar.jpg",
        color: "bg-emerald-100"
    },
    {
        name: "Tech Institute of Delhi",
        logo: "/holy_child_sonipat.png",
        color: "bg-pink-100"
    },
    {
        name: "National Medical College",
        logo: "/ITS_Dental_GN.jpg",
        color: "bg-green-100"
    },
    {
        name: "Arts & Design Academy",
        logo: "/ITS_Engineering_College.webp",
        color: "bg-orange-100"
    },
    {
        name: "Global Business School",
        logo: "/ITS_Ghaziabad.png",
        color: "bg-indigo-100"
    },
    {
        name: "Institute of Law",
        logo: "/MERI.png",
        color: "bg-violet-100"
    },
    {
        name: "Science Research Center",
        logo: "/NIIMS-imag.jpg",
        color: "bg-cyan-100"
    },
    {
        name: "Engineering Campus",
        logo: "/nkbps.webp",
        color: "bg-rose-100"
    },
    {
        name: "Engineering Campus",
        logo: "/PDM_University_logo.svg",
        color: "bg-rose-100"
    },
    {
        name: "Engineering Campus",
        logo: "/Ramakrishna.png",
        color: "bg-rose-100"
    },
    {
        name: "Pt deen dayal upadhyay",
        logo: "/deen_dayal.avif",
        color: "bg-rose-100"
    },
    {
        name: "Pt deen dayal upadhyay",
        logo: "/ICARE.png",
        color: "bg-rose-100"
    },
];

export default function Clients() {
    return (
        <section className="py-24 bg-white overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute top-20 right-0 w-64 h-64 bg-[#4ACF50] rounded-full blur-[100px] opacity-10 pointer-events-none" />
            <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#E91E63] rounded-full blur-[100px] opacity-10 pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-[#1e1b4b] tracking-tighter mb-4">
                            Trusted by Leading Institutions
                        </h2>
                        <div className="w-24 h-3 bg-[#E91E63] mx-auto rounded-full border-2 border-[#1e1b4b] shadow-[4px_4px_0px_0px_#1e1b4b]" />
                        <p className="mt-6 text-xl text-[#1e1b4b]/70 font-bold max-w-2xl mx-auto">
                            Proud catering partners for top universities and colleges across the region.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {clients.map((client, index) => (
                        <motion.div
                            key={client.logo}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: index * 0.05 }}
                            whileHover={{
                                scale: 1.1,
                                y: -10,
                                rotate: index % 2 === 0 ? 5 : -5,
                                transition: { type: "spring", stiffness: 800, damping: 15 }
                            }}
                            whileTap={{
                                scale: 0.9,
                                rotate: 0,
                                transition: { type: "spring", stiffness: 800, damping: 15 }
                            }}
                            className="group relative h-48 rounded-[32px] border-2 border-[#1e1b4b] bg-white shadow-[4px_4px_0px_0px_#1e1b4b] hover:shadow-[8px_8px_0px_0px_#4ACF50] transition-all duration-300 overflow-hidden cursor-pointer"
                        >
                            {/* Card Content */}
                            <div className="absolute inset-0 flex items-center justify-center p-6 bg-white">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    fill
                                    sizes="(min-width: 768px) 25vw, 50vw"
                                    className="object-contain p-6 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

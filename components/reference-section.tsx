"use client"

import Image from "next/image"
import { motion } from "framer-motion"

import Link from "next/link"

const references = [
    {
        title: "Korean Acorn B2B (USA/Canada)",
        category: "K-Food / Ingredients",
        image: "/images/korean_acorn_ref.png", // User provided full screenshot
        link: "https://koreanacorn.com/"
    },
    {
        title: "GlobalExport (Used Car Export)",
        category: "Automotive / B2B Platform",
        image: "/images/totaload_ref.PNG", // User provided screenshot
        link: "https://totaload.com/"
    },
    {
        title: "Trynic (AI Video Platform)",
        category: "SaaS / AI Service",
        image: "/images/trynic_ref.png", // User provided screenshot
        link: "https://www.trynicai.com/"
    },
]

export function ReferenceSection() {
    return (
        <section id="references" className="py-24 bg-zinc-950 text-white relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Proven Success
                    </h2>
                    <p className="text-gray-400 text-lg">
                        이미 많은 제조사들이 <span className="text-cyan-400">Export Web Maker</span>를 통해 <br className="hidden md:block" />
                        글로벌 시장에서 성과를 내고 있습니다.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {references.map((ref, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            whileHover={{ y: -10 }}
                            className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10 bg-white/5 cursor-pointer"
                        >
                            <Link href={ref.link || "#"} target={ref.link !== "#" ? "_blank" : undefined} className="block w-full h-full">
                                <Image
                                    src={ref.image}
                                    alt={ref.title}
                                    fill
                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-1 block">
                                        {ref.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                                        {ref.title}
                                        {ref.link !== "#" && (
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-sm bg-white/10 p-1 rounded-full">↗</span>
                                        )}
                                    </h3>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

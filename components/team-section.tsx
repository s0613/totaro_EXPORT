"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const teamMembers = [
    {
        name: "태준",
        role: "Project Manager & AI Engineer",
        image: "/images/taejun.webp",
        link: "https://v0-portfolio-website-chi-bay.vercel.app",
        tags: ["PNP", "AI Automation", "Full Stack"]
    },
    {
        name: "승주",
        role: "Frontend Specialist",
        image: "/images/seungju.webp",
        link: "https://www.songseungju.dev/",
        tags: ["React", "UI/UX", "Animation"]
    },
    {
        name: "준빈",
        role: "Backend & Cloud Architect",
        image: "/images/junbin.webp",
        link: "https://v0-portfoliothefstack-gules-psi.vercel.app",
        tags: ["Serverless", "DB Optimization", "Security"]
    },
    {
        name: "상준",
        role: "Design Lead",
        image: "/images/sangjune2.webp",
        link: "https://sangjune-portfolio.vercel.app/",
        tags: ["Brand Identity", "3D Motion", "Visual"]
    },
]

export function TeamSection() {
    return (
        <section id="team" className="py-24 bg-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400"
                    >
                        누가 만드는가? (Who Makes It)
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl font-semibold text-white mb-4"
                    >
                        한 명의 비용으로, 한 팀의 역량을.
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
                    >
                        사진을 클릭하여 각 팀원의 포트폴리오에서 <br className="hidden sm:block" />
                        <span className="text-cyan-400 font-semibold">경력, 학력, 자격증</span>을 확인하실 수 있습니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group"
                        >
                            <Link
                                href={member.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(0,242,255,0.2)]"
                            >
                                {/* Removed overlay text as the image itself is the design (Banner style) */}
                                <div className="relative w-full">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                                    <Image
                                        src={member.image}
                                        alt={`${member.name} - ${member.role}`}
                                        width={1200}
                                        height={400}
                                        className="w-full h-auto object-contain"
                                    />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

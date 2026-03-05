"use client";

import { motion } from "framer-motion";

const PROJECTS = [
    {
        title: "SMART_LAMP_IOT",
        tags: ["IoT", "Microcontroller", "Energy Efficiency"],
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        description: "Rancang Bangun Sistem Monitoring Otomatis pada Alat Penerangan Jalan (APJ) berbasis IoT.",
    },
    {
        title: "FIRE_DETECTOR",
        tags: ["Hardware", "Sensors", "Safety System"],
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop",
        description: "Prototype alat deteksi dini kebakaran untuk peningkatan keselamatan kerja.",
    },
    {
        title: "WEB_POS_SYSTEM",
        tags: ["Web App", "Fullstack", "Database"],
        image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2070&auto=format&fit=crop",
        description: "Sistem Point of Sales (POS) terintegrasi berbasis website.",
    },
    {
        title: "FLY_ASH_ANALYSIS",
        tags: ["Power Systems", "Control", "Maintenance"],
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop",
        description: "Analisis sistem Fly Ash untuk mengurangi potensi downtime di area pembangkitan.",
    }
];

export default function PortfolioSection() {
    return (
        <section className="min-h-screen w-full py-24 px-6 md:px-12 relative z-20">

            {/* Decorative Grid Background Elements */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* About Me Section */}
                <div className="mb-32">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-syncopate font-bold text-white uppercase tracking-[0.2em] mb-4">
                            SYSTEM LOG <span className="text-cyan-400">/ ABOUT</span>
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-cyan-400/50 to-transparent mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-6 text-gray-300 font-inter leading-relaxed">
                            <p className="text-lg">
                                Saya adalah Fresh Graduate Teknik Elektro dari Universitas Udayana dengan penjurusan Power/Tegangan Tinggi dan IPK 3.69.
                            </p>
                            <p>
                                Berpengalaman di bidang sistem kontrol, instrumen, dan pengembangan solusi berbasis Internet of Things (IoT). Saya berkomitmen untuk mengembangkan sistem kelistrikan, otomasi, dan efisiensi energi yang terintegrasi dengan teknologi digital.
                            </p>

                            <div className="pt-6">
                                <h3 className="text-cyan-400 font-syncopate tracking-widest text-sm mb-4">CORE CAPABILITIES</h3>
                                <div className="flex flex-wrap gap-3">
                                    {["IoT Development", "Power Systems", "Automation & Control", "Microcontroller", "Graphic Design"].map(skill => (
                                        <span key={skill} className="text-xs font-inter uppercase tracking-wider text-gray-400 bg-gray-900 px-3 py-1.5 border border-gray-800 rounded-sm">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Status Terminal */}
                        <div className="bg-[#050505] border border-cyan-400/20 p-6 rounded-sm relative">
                            <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-400 animate-pulse m-2 shadow-[0_0_10px_#00ffff]" />
                            <h3 className="text-cyan-400 font-syncopate tracking-widest text-xs mb-6 border-b border-cyan-400/20 pb-2">OPERATIVE STATUS</h3>

                            <ul className="space-y-4 font-inter text-sm">
                                <li className="flex justify-between">
                                    <span className="text-gray-500">LOCATION</span>
                                    <span className="text-white">LOMBOK TIMUR, NTB</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-gray-500">AVAILABILITY</span>
                                    <span className="text-orange-500">OPEN TO WORK</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-gray-500">CONTACT</span>
                                    <span className="text-white">+62 878 2067 8698</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* My Work Section */}
                <div className="mb-32">
                    {/* Section Header */}
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-syncopate font-bold text-white uppercase tracking-[0.2em] mb-4">
                            SYSTEM LOG <span className="text-cyan-400">/ PROJECTS</span>
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-cyan-400/50 to-transparent mt-4" />
                    </div>

                    {/* Project Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {PROJECTS.map((project, idx) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: idx * 0.2 }}
                                className="group relative bg-[#050505] border border-cyan-400/20 rounded-sm overflow-hidden hover:border-cyan-400 transition-colors duration-500"
                            >
                                {/* Project Image Container */}
                                <div className="relative h-64 w-full overflow-hidden">
                                    <div className="absolute inset-0 bg-cyan-900/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="object-cover w-full h-full filter grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-700 ease-out"
                                    />

                                    {/* Glowing Accent Corner */}
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-orange-500/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
                                </div>

                                {/* Project Details */}
                                <div className="p-6 relative">
                                    {/* Background Glitch Line Hover */}
                                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-cyan-400 group-hover:w-full transition-all duration-500 ease-out" />

                                    <h3 className="text-2xl font-syncopate font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 font-inter text-sm mb-6">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs font-inter uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-2 py-1 border border-cyan-400/20 rounded-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Contact Me Section */}
                <div className="mb-12">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-5xl font-syncopate font-bold text-white uppercase tracking-[0.2em] mb-4">
                            SYSTEM LOG <span className="text-cyan-400">/ PROTOCOL</span>
                        </h2>
                        <div className="h-px w-full bg-gradient-to-r from-cyan-400/50 to-transparent mt-4" />
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-center justify-between bg-[#050505] border border-cyan-400/20 p-8 md:p-12 rounded-sm relative overflow-hidden group hover:border-cyan-400 transition-colors duration-500">
                        <div className="absolute inset-0 bg-cyan-400/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />

                        <div className="relative z-10 z-10">
                            <h3 className="text-2xl font-syncopate text-white mb-2">INITIATE HANDSHAKE</h3>
                            <p className="text-gray-400 font-inter">Transmit coordinates for potential collaborations.</p>
                        </div>

                        <a
                            href="mailto:fathonijoniwijaya@gmail.com"
                            className="relative z-10 block px-8 py-4 bg-cyan-400/10 border border-cyan-400 text-cyan-400 font-syncopate tracking-widest text-sm hover:bg-cyan-400 hover:text-black transition-colors duration-300"
                        >
                            ESTABLISH UPLINK
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

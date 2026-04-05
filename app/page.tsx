"use client";

import { MoveRight } from "lucide-react";
import { interiors } from "@/data/interiors";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoomScrollCanvas from "@/components/RoomScrollCanvas";
import TextOverlay from "@/components/TextOverlay";
import { motion } from "framer-motion";

export default function Home() {
  const room = interiors[0];

  return (
    <main className="bg-black text-white selection:bg-primary-500 selection:text-black min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Hero Background using the first frame */}
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${room.folderPath}/ezgif-frame-001.jpg)` }}
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        
        <div className="relative z-20 flex flex-col items-center text-center px-4 mt-20">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-primary-400 tracking-[0.4em] text-xs md:text-sm uppercase mb-8"
          >
            {room.tagline}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8"
          >
            {room.name}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col items-center gap-6 mt-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-white/50">Scroll to explore</p>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent" 
            />
          </motion.div>
        </div>
      </section>

      {/* Scrollytelling Experience */}
      <section className="relative w-full bg-black">
        <RoomScrollCanvas folderPath={room.folderPath} frameCount={200} />
        
        {/* Texts that scroll over the canvas */}
        <div className="absolute inset-0 pointer-events-none flex flex-col" style={{ height: "800vh" }}>
          {room.sections.map((section, idx) => (
             <TextOverlay 
                key={idx} 
                title={section.title} 
                subtitle={section.subtitle} 
                align={idx % 2 === 0 ? "left" : "right"} 
             />
          ))}
        </div>
      </section>

      {/* Details / Gallery */}
      <section className="py-32 md:py-48 px-6 md:px-12 bg-neutral-950 border-t border-white/5">
         <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl md:text-6xl font-light tracking-wide mb-10"
                >
                  The Details.
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="text-xl md:text-2xl text-white/60 font-light mb-16 max-w-lg leading-relaxed"
                >
                  {room.description}
                </motion.p>
                <div className="space-y-6">
                  {room.features.map((feature, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                      className="flex items-center gap-6 border-b border-white/10 pb-6"
                    >
                      <span className="text-primary-500 text-sm tracking-[0.2em] font-medium">0{i + 1}</span>
                      <span className="text-xl font-light">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 relative">
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  src={`${room.folderPath}/ezgif-frame-040.jpg`} 
                  alt="Detail 1" 
                  className="w-full h-[40vh] object-cover shadow-2xl shadow-black/50" 
                />
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  src={`${room.folderPath}/ezgif-frame-160.jpg`} 
                  alt="Detail 2" 
                  className="w-full h-[40vh] object-cover mt-12 shadow-2xl shadow-black/50" 
                />
              </div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-48 px-6 text-center bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-500 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light mb-12 max-w-4xl leading-tight"
          >
            Design completely tailored to you.
          </motion.h2>
          <motion.button 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group flex items-center justify-center gap-4 bg-white text-black px-10 py-5 rounded-sm text-sm uppercase tracking-[0.2em] hover:bg-primary-100 transition-all duration-300"
          >
            Book a Consultation
            <MoveRight className="group-hover:translate-x-2 transition-transform duration-300" size={18} />
          </motion.button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

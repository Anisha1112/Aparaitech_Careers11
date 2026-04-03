import React from "react";
import { MapPin, Mail, Phone, MessageCircle, Linkedin, Instagram, Youtube } from "lucide-react";
import Particles from "react-tsparticles";
import ALogo from "../assets/ALogo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "917757006693";

  return (
    <footer className="relative text-white overflow-hidden">

      {/* 🌌 Creative Particle Background */}
      <Particles
        className="absolute inset-0 -z-20"
        options={{
          fpsLimit: 60,
          particles: {
            number: { value: 30 },
            size: { value: 2 },
            move: { speed: 0.6 },
            opacity: { value: 0.4 },
            color: { value: ["#ff6ec7", "#6b5bff", "#ffcf00"] },
            links: { enable: true, distance: 150, color: "#ffffff", opacity: 0.2, width: 1 }
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
          },
        }}
      />

      {/* 🎨 Vibrant Gradient + Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-900 via-purple-900 to-pink-900/80"></div>
      <div className="absolute inset-0 -z-10 bg-black/40"></div>

      {/* ✨ Blurred Glow Blobs */}
      <div className="absolute w-96 h-96 bg-purple-600 blur-[200px] opacity-30 top-10 left-10 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-pink-500 blur-[200px] opacity-30 bottom-20 right-20 animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 z-10">

        {/* 🏢 About Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src={ALogo} alt="Logo" className="h-12" />
              <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-pink-500 text-transparent bg-clip-text">
                Aparaitech
              </h2>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              Transforming ideas into futuristic digital solutions. AI-powered apps, web & mobile experiences designed for innovation and growth.
            </p>
            <p className="text-sm text-gray-400 italic">
              "Innovate. Build. Scale. 🚀"
            </p>

            {/* 🌐 Social Buttons */}
            <div className="flex gap-4 mt-4">
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-green-500 hover:scale-110 transition transform shadow-lg">
                <MessageCircle />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-blue-500 hover:scale-110 transition transform shadow-lg">
                <Linkedin />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-pink-500 hover:scale-110 transition transform shadow-lg">
                <Instagram />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-red-500 hover:scale-110 transition transform shadow-lg">
                <Youtube />
              </a>
            </div>
          </div>

          {/* 📍 Contact Card */}
          <div className="relative">
            <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
              <h3 className="text-2xl font-semibold mb-6 text-yellow-400">Contact & Location</h3>
              <div className="flex flex-col gap-4 text-gray-300 text-sm">
                <div className="flex items-center gap-3 hover:text-yellow-400 transition">
                  <MapPin className="text-yellow-400" size={18} />
                  Baramati, Maharashtra, India
                </div>
                <a href="mailto:hagareanisha@gmail.com" className="flex items-center gap-3 hover:text-yellow-400 transition">
                  <Mail className="text-yellow-400" size={18} />
                  hagareanisha@gmail.com
                </a>
                <a href="tel:+917757006693" className="flex items-center gap-3 hover:text-yellow-400 transition">
                  <Phone className="text-yellow-400" size={18} />
                  +91 7757006693
                </a>
              </div>

              {/* 🗺️ Map */}
              <div className="mt-6 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-500">
                <iframe
                  title="Baramati Map"
                  src="https://www.google.com/maps?q=Baramati,Maharashtra&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  loading="lazy"
                  className="rounded-xl"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-3">
          <p>© {currentYear} Aparaitech Technologies</p>
          <p className="text-xs text-gray-500">Designed with ❤️ for Final Year Projects</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
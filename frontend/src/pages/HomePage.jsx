import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  X,
  ArrowUp,
  MessageCircle,
  Linkedin,
  Phone,
} from "lucide-react";
import Particles from "react-tsparticles";

const HomePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const [showChat, setShowChat] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { text: "Hi 👋 Welcome to Aparaitech!", sender: "bot" },
  ]);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { text: input, sender: "user" },
      { text: "Thank you! We will reach out soon 🚀", sender: "bot" },
    ]);
    setInput("");
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden">

      {/* ✨ PARTICLES */}
      <Particles
        className="absolute inset-0 -z-20"
        options={{
          particles: {
            number: { value: 50 },
            size: { value: 2 },
            move: { speed: 1 },
            opacity: { value: 0.5 },
          },
        }}
      />

      {/* 🌌 BACKGROUND */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/home-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* 🔥 HERO */}
      <section id="home" className="relative flex flex-col items-center justify-center text-center py-36 px-6">

        <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[150px] opacity-30 rounded-full top-0"></div>

        <p className="mb-4 text-sm uppercase tracking-widest text-yellow-400">
          🚀 Innovation & Career Growth
        </p>

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 
          bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 
          text-transparent bg-clip-text"
        >
          Empowering Students <br /> to Build Real-World Tech
        </motion.h1>

        <p className="text-gray-300 max-w-2xl text-lg mb-8 leading-relaxed">
          At <span className="text-yellow-400 font-semibold">Aparaitech</span>, 
          we combine <span className="text-white font-semibold">AI, Web & Mobile technologies</span> 
          to create solutions that help students and startups bring ideas to life efficiently and innovatively.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105"
          >
            Start Your Project 🚀
          </button>

          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition"
          >
            Explore Services
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: "500+", label: "Projects Completed" },
            { value: "300+", label: "Student Clients" },
            { value: "100+", label: "Technologies Mastered" },
            { value: "24/7", label: "Mentorship Support" },
          ].map((item, i) => (
            <div key={i}>
              <h3 className="text-2xl font-bold text-yellow-400">{item.value}</h3>
              <p className="text-gray-400 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 💡 ABOUT */}
      <section id="about" className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">About Aparaitech</h2>
        <p className="text-gray-300 leading-8">
          Aparaitech is a forward-thinking tech company aimed at helping students and young innovators 
          gain practical experience by building AI-powered, web, and mobile solutions for real-world challenges.
        </p>
      </section>

      {/* 💎 SERVICES */}
      <section id="services" className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "AI Solutions",
            "Web Development",
            "Mobile Apps",
            "Cloud Integration",
            "UI/UX Design",
            "Data Analytics",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl"
            >
              <h3 className="text-xl font-bold mb-3">{item}</h3>
              <p className="text-gray-300">
                Practical {item} experience to help students and startups innovate and succeed.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🚀 PROJECTS */}
      <section id="projects" className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Our Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "AI Chatbot Assistant",
            "E-Learning Platform",
            "Smart Booking System",
          ].map((project, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 shadow-lg hover:scale-105"
            >
              <h3 className="font-bold text-lg">{project}</h3>
              <p className="text-gray-300 mt-2">
                Student-focused, scalable applications built to solve real challenges.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 📩 CONTACT */}
      <section id="contact" className="py-24 px-6 flex justify-center">
        <div className="w-full max-w-xl p-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

          <h2 className="text-3xl font-bold text-center mb-6">
            Collaborate with Us 💡
          </h2>

          <div className="flex flex-col gap-4">
            <input placeholder="Your Name" className="p-3 rounded bg-white/20 text-white"/>
            <input placeholder="Your Email" className="p-3 rounded bg-white/20 text-white"/>
            <textarea placeholder="Message" className="p-3 rounded bg-white/20 text-white"/>

            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-3 rounded font-bold">
              Send Message 🚀
            </button>
          </div>
        </div>
      </section>

      {/* FLOAT BUTTONS */}
      <div className="fixed right-6 top-1/3 flex flex-col gap-4">
        <button className="bg-green-500 p-3 rounded-full"><Phone /></button>
        <button className="bg-blue-500 p-3 rounded-full"><Linkedin /></button>
        <button onClick={()=>setShowChat(!showChat)} className="bg-purple-500 p-3 rounded-full"><MessageCircle /></button>
      </div>

      {/* CHAT */}
      {showChat && (
        <div className="fixed bottom-20 right-6 bg-white text-black p-4 w-80 rounded-xl">
          <div className="flex justify-between">
            <h3>Chat</h3>
            <X onClick={()=>setShowChat(false)} />
          </div>

          {messages.map((m,i)=>(<div key={i}>{m.text}</div>))}

          <input value={input} onChange={(e)=>setInput(e.target.value)} className="w-full p-2 mt-2 border rounded"/>
          <button onClick={sendMessage} className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">Send</button>
        </div>
      )}

      {/* SCROLL */}
      <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
        className="fixed bottom-6 right-6 bg-yellow-400 p-3 rounded-full">
        <ArrowUp />
      </button>

    </div>
  );
};

export default HomePage;
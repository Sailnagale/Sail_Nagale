"use client";

import { useState, ChangeEvent } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [method, setMethod] = useState<"whatsapp" | "email">("email");

  const WHATSAPP_NUMBER = "7558347738";
  const YOUR_EMAIL = "sail.nagale24@vit.edu";

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields");
      return;
    }

    if (method === "whatsapp") {
      const message = `*New Message Received via Portfolio*\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(whatsappUrl, "_blank");
    } else {
      const subject = encodeURIComponent(`Contact Form: Message from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoUrl = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`;
      window.location.href = mailtoUrl;
    }

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full h-full flex flex-col justify-between">
      <div>
        <h2 className="text-3xl font-bold mb-8 text-white">Send a Message</h2>

        {/* Unified Toggle Switch */}
        <div className="flex bg-[#0a0a0f]/50 p-1 rounded-xl mb-8 relative border border-[#1f293d]">
          <div
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gray-800 rounded-lg transition-transform duration-300 ease-in-out border border-gray-600 shadow-md"
            style={{ transform: method === "whatsapp" ? "translateX(0)" : "translateX(calc(100% + 8px))" }}
          />
          <button
            type="button"
            onClick={() => setMethod("whatsapp")}
            className={`w-1/2 py-2.5 text-sm font-bold tracking-wide rounded-lg z-10 flex items-center justify-center gap-2 transition-colors ${
              method === "whatsapp" ? "text-green-400" : "text-gray-400 hover:text-white"
            }`}
          >
            <FaWhatsapp size={18} /> WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setMethod("email")}
            className={`w-1/2 py-2.5 text-sm font-bold tracking-wide rounded-lg z-10 flex items-center justify-center gap-2 transition-colors ${
              method === "email" ? "text-neon-cyan" : "text-gray-400 hover:text-white"
            }`}
          >
            <FaEnvelope size={16} /> Email
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 bg-[#0a0a0f]/60 border border-[#1f293d] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all duration-300"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-3 bg-[#0a0a0f]/60 border border-[#1f293d] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all duration-300"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              className="w-full px-4 py-3 bg-[#0a0a0f]/60 border border-[#1f293d] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all duration-300 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className={`w-full mt-8 px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg ${
          method === "whatsapp" 
            ? "bg-gradient-to-r from-green-600 to-green-500 hover:shadow-green-500/25 text-white" 
            : "bg-gradient-to-r from-neon-cyan to-blue-600 hover:shadow-neon-cyan/25 text-[#050505]"
        }`}
      >
        <span>{method === "whatsapp" ? "Open in WhatsApp" : "Send via Email"}</span>
        <FaPaperPlane className={method === "whatsapp" ? "text-white" : "text-[#050505]"} />
      </motion.button>
    </form>
  );
}

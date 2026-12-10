
import { useState } from "react";

import {
  Mic,
  ArrowUp,
  Sparkles,
  Plus,
  AudioLines,
  MessageCircle
} from "lucide-react";

import { motion } from "framer-motion";

export default function Home() {
  const [message, setMessage] = useState("");

  const suggestions = [
    "Me ajude a organizar meu dia",
    "Pesquise algo para mim",
    "Vamos desenvolver um projeto"
  ];

  function handleSend() {
    if (!message.trim()) return;

    console.log("Mensagem enviada:", message);

    setMessage("");
  }

  return (
    <div className="home-container">

      <div className="welcome-area">

        <div className="welcome-badge">
          <Sparkles size={14} />
          SUA ASSISTENTE PESSOAL
        </div>

        <h1>
          Olá, <span>Painho.</span>
        </h1>

        <p>
          Estava esperando por você.
          <br />
          O que vamos fazer hoje?
        </p>

      </div>

      <motion.div
        className="avatar-container"
        animate={{
          y: [0, -9, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >

        <div className="avatar-glow" />

        <div className="avatar-core">
          <Sparkles size={55} strokeWidth={1.2} />
        </div>

        <div className="avatar-ring ring-one" />
        <div className="avatar-ring ring-two" />

      </motion.div>

      <div className="assistant-status">
        <span className="status-dot" />
        COCOTA ESTÁ AGUARDANDO
      </div>

      <div className="suggestions">

        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            className="suggestion-card"
            onClick={() => setMessage(suggestion)}
          >
            <MessageCircle size={16} />
            <span>{suggestion}</span>
          </button>
        ))}

      </div>

      <div className="chat-input-container">

        <button className="input-add">
          <Plus size={21} />
        </button>

        <input
          type="text"
          placeholder="Converse com a COCOTA..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button className="input-microphone">
          <Mic size={20} />
        </button>

        <button
          className="input-send"
          onClick={handleSend}
        >
          <ArrowUp size={20} />
        </button>

      </div>

      <div className="input-footer">
        <AudioLines size={13} />
        <span>COCOTA • PERSONAL AI</span>
        <span className="footer-divider">·</span>
        <span>VERSÃO 0.1</span>
      </div>

    </div>
  );
}

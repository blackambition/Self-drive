/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Sparkles, ChevronDown, Bot, User, HelpCircle, AlertCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
  simulated?: boolean;
}

interface AIChatBotProps {
  isFloating?: boolean;
  isOpenFloating?: boolean;
  onCloseFloating?: () => void;
  onOpenFloating?: () => void;
}

const QUICK_QUESTIONS = [
  "What is Himba village photography etiquette?",
  "Tell me Van Zyl's Pass 4x4 safety tips",
  "Where is the last reliable fuel stop in Kunene?",
  "What should I do if I see desert elephants?",
];

export default function AIChatBot({
  isFloating = false,
  isOpenFloating = false,
  onCloseFloating,
  onOpenFloating,
}: AIChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-welcome",
      role: "model",
      text: "Hello! I am your **Kunene Trails Expert Travel Planner**. 🇳🇦\n\nI am based in Opuwo and know the gravel tracks, water crossings, and Himba communities of Kaokoland intimately. \n\nHow can I help you plan your Namibian self-drive or cultural adventure today? Ask me about road conditions, cultural etiquette, or packing tips!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setErrorMsg(null);

    try {
      // Fetch response from server-side Express API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          // Extract history excluding the welcome message and mapping to the model's structure
          history: messages
            .filter((m) => m.id !== "msg-welcome")
            .map((m) => ({
              role: m.role,
              text: m.text,
            })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to receive response from your Opuwo base camp.");
      }

      const data = await response.json();

      const modelMessage: Message = {
        id: `msg-model-${Date.now()}`,
        role: "model",
        text: data.text || "I couldn't generate a response. Please ask again.",
        timestamp: new Date(),
        simulated: data.simulated,
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (err: any) {
      console.error("AI Assistant Chat Error:", err);
      setErrorMsg(err.message || "Connection lost. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const renderMessageText = (text: string) => {
    // Basic Markdown formatting helper for bold and bullets
    const lines = text.split("\n");
    return lines.map((line, i) => {
      let formatted = line;
      // Handle bold (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-bold text-amber-900">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const isBullet = line.trim().startsWith("* ") || line.trim().startsWith("- ");
      const lineContent = isBullet ? formatted.replace(/^[\*\-\s]+/, "") : formatted;

      if (isBullet) {
        return (
          <li key={i} className="ml-4 list-disc pl-1 text-xs sm:text-sm text-stone-700 leading-relaxed my-1">
            {parts.length > 0 ? parts : lineContent}
          </li>
        );
      }

      return (
        <p key={i} className="text-xs sm:text-sm text-stone-700 leading-relaxed my-1 min-h-[1rem]">
          {parts.length > 0 ? parts : formatted}
        </p>
      );
    });
  };

  // Render Chat Window
  const chatWindow = (
    <div id="ai-chat-window" className={`flex flex-col bg-white border border-stone-200 shadow-xl overflow-hidden ${
      isFloating ? "fixed bottom-24 right-6 w-92 sm:w-96 h-130 rounded-2xl z-50 animate-in slide-in-from-bottom-5 duration-300" : "w-full h-150 rounded-xl"
    }`}>
      {/* Top Banner / Header */}
      <div className="px-5 py-4 bg-amber-900 text-white flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-full bg-amber-700 border border-amber-600 flex items-center justify-center text-amber-100">
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>
          <div>
            <h3 className="text-xs font-serif font-bold tracking-tight">Opuwo Travel Advisor</h3>
            <div className="flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] text-amber-200 uppercase tracking-widest font-sans">Specialist AI</span>
            </div>
          </div>
        </div>
        {isFloating && (
          <button
            onClick={onCloseFloating}
            className="text-amber-200 hover:text-white p-1 rounded-full hover:bg-amber-800 transition-colors"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Messages Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-stone-50/70">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              m.role === "user" ? "bg-amber-100 text-amber-800" : "bg-amber-900 text-white"
            }`}>
              {m.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            {/* Bubble */}
            <div className="max-w-[75%] space-y-1">
              <div className={`px-4 py-3 rounded-2xl shadow-xs text-stone-800 text-xs sm:text-sm ${
                m.role === "user" 
                  ? "bg-amber-600 text-white rounded-tr-xs" 
                  : "bg-white border border-stone-100 rounded-tl-xs"
              }`}>
                {m.role === "user" ? (
                  <p className="leading-relaxed">{m.text}</p>
                ) : (
                  <div className="space-y-0.5">
                    {renderMessageText(m.text)}
                  </div>
                )}
              </div>
              {m.simulated && (
                <span className="text-[9px] text-amber-600 bg-amber-50 border border-amber-200/50 px-1.5 py-0.5 rounded flex items-center space-x-1 w-max">
                  <HelpCircle className="w-2.5 h-2.5 shrink-0" />
                  <span>Sandbox Demo Mode</span>
                </span>
              )}
              <span className="block text-[9px] text-stone-400 pl-1.5">
                {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-full bg-amber-900 text-white flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="bg-white border border-stone-100 px-4 py-3 rounded-2xl rounded-tl-xs shadow-xs">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Opuwo Radio Signal Error</p>
              <p className="text-red-600 mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      {messages.length === 1 && !isLoading && (
        <div className="px-5 py-2 border-t border-stone-100 bg-white">
          <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-1.5 flex items-center space-x-1">
            <HelpCircle className="w-3 h-3 text-amber-600" />
            <span>Recommended planner queries</span>
          </span>
          <div className="flex flex-col gap-1">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickQuestion(q)}
                className="text-left w-full text-[11px] text-amber-900 bg-amber-50/60 hover:bg-amber-50 hover:text-amber-800 border border-amber-600/10 hover:border-amber-600/30 px-3 py-1.5 rounded-lg transition-colors truncate"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-4 border-t border-stone-100 bg-white flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about 4x4 spares, water, or Himba culture..."
          className="flex-1 bg-stone-50 border border-stone-200 focus:border-amber-600 rounded-xl px-4 py-2.5 text-xs focus:outline-hidden placeholder:text-stone-400 text-stone-800"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-amber-600 hover:bg-amber-700 disabled:bg-stone-200 text-white p-2.5 rounded-xl transition-colors shrink-0 flex items-center justify-center shadow-md shadow-amber-600/10 cursor-pointer"
          disabled={!input.trim() || isLoading}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );

  if (!isFloating) {
    return chatWindow;
  }

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpenFloating && (
        <button
          id="floating-ai-trigger"
          onClick={onOpenFloating}
          className="fixed bottom-6 right-6 bg-amber-900 hover:bg-amber-800 text-amber-100 p-4 rounded-full shadow-2xl border border-amber-700/50 hover:scale-105 transition-transform z-50 flex items-center justify-center group cursor-pointer"
          aria-label="Open AI Trip Assistant"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out font-sans text-xs font-bold uppercase tracking-wider pl-0 group-hover:pl-2 text-white block">
            AI Assistant
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpenFloating && chatWindow}
    </>
  );
}

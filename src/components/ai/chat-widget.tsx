"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@/hooks/use-chat";
import { useLang } from "@/contexts/language";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, isLoading, sendMessage } = useChat();
  const { t } = useLang();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isLoading) return;
    setInput("");
    sendMessage(text);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#d4a843] to-[#b8922e] text-[#05091a] text-2xl shadow-lg hover:scale-105 transition-transform flex items-center justify-center"
        aria-label="Open chat"
      >
        {open ? "✕" : "🤖"}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] h-[460px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 py-3 flex items-center gap-3">
            <span className="text-2xl">🤖</span>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">AI Assistant</p>
              <p className="text-indigo-200 text-xs flex items-center gap-1"><span className="w-2 h-2 bg-green-400 rounded-full inline-block" /> Online</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white text-lg">×</button>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-50 p-3 space-y-3">
            <div className="flex gap-2">
              <span className="text-lg">🤖</span>
              <div className="bg-white rounded-2xl rounded-tl-sm px-3 py-2 text-sm text-gray-700 shadow-sm max-w-[85%]">{t.chat.greeting}</div>
            </div>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "assistant" && <span className="text-lg">🤖</span>}
                <div className={`rounded-2xl px-3 py-2 text-sm max-w-[85%] shadow-sm ${m.role === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-white text-gray-700 rounded-tl-sm"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2">
                <span className="text-lg">🤖</span>
                <div className="bg-white rounded-2xl px-4 py-3 shadow-sm flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t bg-white p-3 flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ask me anything..."
              rows={2}
              className="flex-1 resize-none text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-400 text-gray-800"
            />
            <button onClick={handleSend} disabled={isLoading || !input.trim()} className="self-end bg-indigo-600 text-white rounded-xl px-3 py-2 text-sm hover:bg-indigo-700 disabled:opacity-50 transition-colors">
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

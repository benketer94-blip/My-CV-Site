import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, X } from "lucide-react";
import { askProfileAssistant } from "@/lib/profile-chat";

type Message = { role: "assistant" | "user"; text: string };

const starterMessage: Message = {
  role: "assistant",
  text: "Hi! Ask me about Benjamin’s projects, skills, experience, or background.",
};

export function ProfileChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([starterMessage]);
  const [isSending, setIsSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [open, messages]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isSending) return;

    const userMessage: Message = { role: "user", text };
    const history = [...messages.slice(1), userMessage].slice(-10);
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setIsSending(true);

    try {
      const result = await askProfileAssistant({ data: { messages: history } });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: result.ok ? result.reply : result.error,
        },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "An unexpected error occurred.";
      setMessages((current) => [...current, { role: "assistant", text: `I couldn’t get a reply: ${message}` }]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="profile-chat fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {open && (
        <section className="chat-window panel tile flex flex-col overflow-hidden rounded-3xl" aria-label="Chat about Benjamin">
          <header className="chat-header flex items-center justify-between border-b border-white/50 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="sphere size-9 shrink-0" aria-hidden="true" />
              <div><p className="font-display text-xs tracking-[0.16em]">ASK ABOUT BENJAMIN</p><p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Profile assistant · Gemini AI</p></div>
            </div>
            <button type="button" className="chat-icon-button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={17} /></button>
          </header>
          <div className="chat-messages flex-1 space-y-4 overflow-y-auto p-4" ref={listRef} aria-live="polite">
            <p className="chat-date-label">A LITTLE ABOUT BENJAMIN</p>
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`chat-bubble ${message.role === "user" ? "chat-bubble-user" : "chat-bubble-assistant"}`}>{message.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="chat-compose flex items-center gap-2 p-3">
            <input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={isSending ? "Waiting for Gemini…" : "Ask a question…"} aria-label="Your question" className="chat-input min-w-0 flex-1" />
            <button type="submit" className="chat-send grid size-10 shrink-0 place-items-center rounded-full" aria-label="Send message" disabled={!draft.trim() || isSending}><ArrowUp size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" className={`chat-launcher sphere ${open ? "chat-launcher-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open}>
        <span>{open ? <X size={19} /> : "CHAT"}</span>
      </button>
    </div>
  );
}

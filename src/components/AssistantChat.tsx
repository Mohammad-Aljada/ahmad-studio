import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { assistant } from "../data/content";
import { WhatsAppIcon } from "./icons";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_HISTORY = 20; // نفس حد الدالة

/** بيحوّل نص الرد لعناصر: روابط الواتس بتصير زر، وباقي الروابط قابلة للضغط */
function renderReply(text: string): ReactNode[] {
  const clean = text.replace(/\*\*(.+?)\*\*/g, "$1");
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(clean))) {
    if (m.index > last) parts.push(clean.slice(last, m.index));
    let url = m[2] ?? m[3];
    let trail = "";
    // نشيل علامات الترقيم اللي لزقت بآخر الرابط
    const t = url.match(/[).,،!؟?]+$/);
    if (t && !m[2]) {
      trail = t[0];
      url = url.slice(0, -trail.length);
    }
    if (/^https:\/\/wa\.me\//.test(url)) {
      parts.push(
        <a
          key={k++}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="my-1.5 flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-[#5b53f0]"
        >
          <WhatsAppIcon size={17} />
          {assistant.whatsappCta}
        </a>,
      );
    } else {
      parts.push(
        <a key={k++} href={url} target="_blank" rel="noopener noreferrer" className="break-all text-sky-brand underline underline-offset-2">
          {m[1] ?? url}
        </a>,
      );
    }
    if (trail) parts.push(trail);
    last = m.index + m[0].length;
    // زر الواتس بياخد سطر لحاله، فما في داعي للسطر الفاضي اللي بعده
    if (/^https:\/\/wa\.me\//.test(url) && !trail && clean[last] === "\n") {
      last += 1;
      re.lastIndex = last;
    }
  }
  if (last < clean.length) parts.push(clean.slice(last));
  return parts;
}

/** "مستشار مشروعك": زر عائم بيفتح شات من تحت، والردود من Claude عن طريق /api/chat */
export default function AssistantChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // انزل لآخر رسالة كل ما يجي نص جديد
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  // مربع الكتابة بيكبر مع النص لحد ٤ أسطر
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [input]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    // آخر ٢٠ رسالة، وأول وحدة لازم تكون من المستخدم
    let toSend = history.slice(-MAX_HISTORY);
    while (toSend.length && toSend[0].role !== "user") toSend = toSend.slice(1);

    const write = (content: string) =>
      setMsgs((cur) => {
        const next = cur.slice();
        next[next.length - 1] = { role: "assistant", content };
        return next;
      });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: toSend }),
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        write(acc);
      }
      if (!acc.trim()) write(assistant.error);
    } catch {
      write(assistant.error);
    } finally {
      setBusy(false);
    }
  };

  const waiting = busy && msgs[msgs.length - 1]?.content === "";

  return (
    <>
      {/* الزر العائم: تحت على اليمين، وزر الواتس على الشمال */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#151A30]/90 px-4 py-3 text-sm font-bold text-white shadow-[0_14px_32px_-14px_rgba(0,0,0,.8)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-sky-brand/50 sm:text-base md:bottom-6 md:right-6 ${
          open ? "pointer-events-none translate-y-3 opacity-0" : ""
        }`}
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <Sparkles size={19} className="text-sky-brand" aria-hidden="true" />
        {assistant.button}
      </button>

      {/* لوحة الشات: من تحت على الموبايل، وجنب الزر على الكمبيوتر */}
      <section
        id="assistant-panel"
        role="dialog"
        aria-label={assistant.title}
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] flex-col overflow-hidden rounded-t-3xl border border-line bg-[#0F1428] shadow-2xl transition duration-300 ease-[cubic-bezier(.2,.7,.2,1)] md:inset-x-auto md:bottom-6 md:right-6 md:h-[min(600px,calc(100dvh-7rem))] md:w-[400px] md:rounded-3xl ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-8 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/20 text-sky-brand" aria-hidden="true">
            <Sparkles size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-bold">{assistant.title}</h2>
            <p className="text-xs text-muted">{assistant.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={assistant.close}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-white/80 transition hover:bg-white/5 hover:text-white"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
          {/* رسالة الترحيب: بتطلع أول ما يفتح الشات، وما بتنبعت للـ API */}
          <div className="max-w-[88%] rounded-2xl rounded-tr-md bg-white/[0.06] px-4 py-3 text-[15px] leading-7 text-white/90">
            {assistant.welcome}
          </div>
          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="ms-auto w-fit max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tl-md bg-primary px-4 py-3 text-[15px] leading-7 text-white">
                {m.content}
              </div>
            ) : m.content ? (
              <div key={i} className="max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-white/[0.06] px-4 py-3 text-[15px] leading-7 text-white/90">
                {renderReply(m.content)}
              </div>
            ) : null,
          )}
          {waiting && (
            <div className="flex w-fit gap-1.5 rounded-2xl rounded-tr-md bg-white/[0.06] px-4 py-4" aria-label="المستشار بيكتب">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-white/50" style={{ animationDelay: `${d * 150}ms` }} />
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex items-end gap-2 border-t border-line p-3"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 1500))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
            rows={1}
            placeholder={assistant.placeholder}
            aria-label={assistant.placeholder}
            tabIndex={open ? 0 : -1}
            className="max-h-[120px] min-h-[46px] flex-1 resize-none rounded-2xl border border-line bg-white/[0.04] px-4 py-3 text-[15px] leading-6 text-white placeholder:text-muted/70 focus:border-primary/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label={assistant.send}
            tabIndex={open ? 0 : -1}
            className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-primary text-white transition hover:bg-[#5b53f0] disabled:opacity-40"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </button>
        </form>
      </section>
    </>
  );
}

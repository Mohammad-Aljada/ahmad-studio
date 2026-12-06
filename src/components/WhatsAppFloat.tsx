import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { messages, waLink, whatsappFloat } from "../data/content";
import { WhatsAppIcon } from "./icons";

const KEY = "wa-bubble-closed";

/** زر واتساب عائم تحت على الشمال، وفوقه فقاعة بتطلع بعد ٣ ثواني لحد ما الزائر يسكّرها */
export default function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let closed = false;
    try {
      closed = localStorage.getItem(KEY) === "1";
    } catch {
      /* التخزين ممكن يكون مسكّر، عادي */
    }
    if (closed) return;
    const t = setTimeout(() => setBubble(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setBubble(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* عادي */
    }
  };

  const href = waLink(messages.start);

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-end md:bottom-6 md:left-6" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      <div
        className={`relative mb-3 origin-bottom-left transition duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
          bubble ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0"
        }`}
        role="status"
      >
        <div className="flex items-center gap-3 rounded-3xl bg-white py-3.5 pe-3 ps-5 text-[#0A0E1A] shadow-[0_18px_40px_-16px_rgba(0,0,0,.6)]">
          <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={bubble ? 0 : -1} className="text-balance text-[15px] font-medium leading-6 sm:text-base">
            {whatsappFloat.bubble}
          </a>
          <button
            type="button"
            onClick={close}
            aria-label={whatsappFloat.close}
            tabIndex={bubble ? 0 : -1}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#0A0E1A]/50 transition hover:bg-black/5 hover:text-[#0A0E1A]"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
        {/* ذيل الفقاعة باتجاه الزر */}
        <span aria-hidden="true" className="absolute -bottom-1.5 left-9 h-4 w-4 rotate-45 rounded-[3px] bg-white" />
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 rounded-full bg-primary px-5 py-3 text-base font-bold text-white shadow-[0_14px_32px_-14px_rgba(0,0,0,.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#5b53f0] active:scale-[0.97]"
      >
        <WhatsAppIcon size={22} />
        {whatsappFloat.label}
      </a>
    </div>
  );
}

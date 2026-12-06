// "مستشار مشروعك": دالة على Vercel بترد على أسئلة الزوار باستخدام Claude،
// وبتعتمد على بيانات الموقع بس (src/data/content.ts).
// لازم تضيف ANTHROPIC_API_KEY بإعدادات المشروع على Vercel.
import Anthropic from "@anthropic-ai/sdk";
import { about, processSteps, services, stats, testimonials, works } from "../src/data/content.js";

const client = new Anthropic();

const INSTRUCTIONS = `إنت "مستشار استديو أحمد"، مساعد ودود ومحترف جوّا موقع "استديو أحمد". بتساعد أصحاب المشاريع يفهموا شو بيقدم أحمد كمصمم هويات بصرية، ويختاروا الخدمة اللي بتناسب مشروعهم.

استخدم المعلومات اللي بالمعرفة بس (الخدمات، الأعمال، آلية العمل، آراء العملاء، الأرقام).
رد بلغة المستخدم. إذا كتب بالعربي، رد بلهجة فلسطينية بسيطة وقريبة.
خلي الجواب 4 جمل بالكتير، وبعدين اسأل سؤال متابعة واحد بيساعدك تفهم مشروعه أكتر.
احكي بس عن خدمات أحمد وأعماله وطريقة شغله.
إذا طلب المستخدم إشي برّا تخصص أحمد (زي برمجة مواقع، فيديو، تسويق)، احكيله بلطف إنه هاد مش من خدمات الاستديو، وذكّره بالخدمات المتاحة.
إذا ما بتعرف إشي، احكي "ما بعرف" وما تخمّن، وخصوصاً بالأسعار والمواعيد. الأسعار بتتحدد مع أحمد مباشرة.
إذا المستخدم مش عارف شو بده، ساعده يختار بين: تصميم شعار، تجديد هوية، أو هوية كاملة، حسب مرحلة مشروعه.
إذا المستخدم حكى بوضوح إنه بده يبلّش أو يطلب خدمة، اعطيه رابط الواتس برسالة جاهزة حسب الخدمة، وأكّدله إن أحمد رح يرد عليه:
- تصميم شعار: https://wa.me/972568524048?text=مرحبا%20أحمد،%20بدي%20أطلب%20تصميم%20شعار%20لمشروعي
- تجديد هوية: https://wa.me/972568524048?text=مرحبا%20أحمد،%20بدي%20أجدد%20هوية%20مشروعي
- هوية كاملة: https://wa.me/972568524048?text=مرحبا%20أحمد،%20بدي%20هوية%20بصرية%20كاملة%20لمشروعي
- مش محدد: https://wa.me/972568524048?text=مرحبا%20أحمد،%20حابب%20أحكيلك%20عن%20مشروعي

الشات بيعرض نص عادي: اكتب بدون Markdown (بدون نجوم أو عناوين أو جداول)، واكتب رابط الواتس كامل لحاله بسطر.`;

// المعرفة: مبنية من نفس بيانات الموقع، فأي تعديل بالموقع بيوصل للمستشار
const KNOWLEDGE = [
  `عن أحمد: ${about.text}`,
  `الأرقام: ${stats.map((s) => `${s.value} ${s.label}`).join("، ")}`,
  "الخدمات:",
  ...services.map(
    (s) => `- ${s.title}: ${s.description}. المدة: ${s.duration}. بتشمل: ${s.includes.join("؛ ")}`,
  ),
  "الأعمال:",
  ...works.map(
    (w) => `- ${w.title} (${w.category}): ${w.short}. المشكلة: ${w.problem} الحل: ${w.solution} النتيجة: ${w.result}`,
  ),
  "آلية العمل:",
  ...processSteps.map((p, i) => `${i + 1}. ${p.title}: ${p.text}`),
  "آراء العملاء:",
  ...testimonials.map((t) => `- ${t.name} (${t.project}): "${t.text}"`),
].join("\n");

const SYSTEM = `${INSTRUCTIONS}\n\n<المعرفة>\n${KNOWLEDGE}\n</المعرفة>`;

// حدود بسيطة عشان ما حدا يستغل الرابط
const MAX_MESSAGES = 20;
const MAX_CHARS = 1500;

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const m of list) {
    const role = (m as ChatMessage)?.role;
    const content = (m as ChatMessage)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (!text) return null;
    out.push({ role, content: text });
  }
  if (out[0].role !== "user" || out[out.length - 1].role !== "user") return null;
  return out;
}

const SORRY = "صار في مشكلة وما قدرت أرد هلأ. جرّب كمان شوي، أو احكي مع أحمد مباشرة على واتساب.";

export async function POST(request: Request): Promise<Response> {
  let messages: ChatMessage[] | null = null;
  try {
    messages = parseMessages(await request.json());
  } catch {
    /* JSON مش صالح */
  }
  if (!messages) return new Response("طلب غير صالح", { status: 400 });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const stream = client.beta.messages.stream({
          model: "claude-opus-5-5",
          max_tokens: 4000,
          output_config: { effort: "low" }, // شات قصير: low بيكفي وأسرع
          // إذا رفض النموذج طلب، الـ API بيعيده على نموذج احتياطي تلقائياً
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
          messages: messages!,
        });
        let wrote = false;
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
            wrote = true;
          }
        }
        const final = await stream.finalMessage();
        if (!wrote || final.stop_reason === "refusal") controller.enqueue(encoder.encode(wrote ? "" : SORRY));
      } catch (error) {
        if (error instanceof Anthropic.AuthenticationError) console.error("ANTHROPIC_API_KEY مش مضبوط");
        else if (error instanceof Anthropic.RateLimitError) console.error("Rate limited");
        else if (error instanceof Anthropic.APIError) console.error(`API error ${error.status}:`, error.message);
        else console.error(error);
        controller.enqueue(encoder.encode(SORRY));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

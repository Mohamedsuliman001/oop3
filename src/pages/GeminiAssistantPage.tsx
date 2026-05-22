import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Trash2, Sparkles } from "lucide-react";
import { askGeminiAssistant, isGeminiKeyMissing } from "../services/geminiService";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MacCodeWindow } from "../components/ui/MacCodeWindow";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
}

export default function GeminiAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      text: "أهلاً بك! أنا مساعد Gemini. يمكنني مساعدتك في فهم مفاهيم البرمجة الكائنية، شرح الأكواد، أو إعطائك أمثلة وتحديات. كيف يمكنني مساعدتك اليوم؟",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const keyMissing = isGeminiKeyMissing();

  const suggestedQuestions = [
    "اشرح لي مفهوم Class في C++",
    "ما الفرق بين Class و Object؟",
    "اشرح التغليف Encapsulation بمثال",
    "كيف أكتب Constructor؟",
    "لماذا يظهر هذا الخطأ في الكود؟",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    setInput("");
    const userMsg: Message = { id: Date.now().toString(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    const responseText = await askGeminiAssistant(
      [...messages, userMsg].map((m) => ({ role: m.role, text: m.text })),
    );

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "model",
      text: responseText,
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleClear = () => {
    setMessages([
      {
        id: "1",
        role: "model",
        text: "أهلاً بك! أنا مساعد Gemini. يمكنني مساعدتك في فهم مفاهيم البرمجة الكائنية.",
      },
    ]);
  };

  const markdownComponents = {
    code({ node, inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || "");
      if (!inline) {
        return (
          <div className="my-4 w-full">
            <MacCodeWindow
              code={String(children).replace(/\n$/, "")}
              title={`snippet.${match ? match[1] : "cpp"}`}
            />
          </div>
        );
      }
      return (
        <code
          className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-blue-300 px-1 rounded mx-0.5 text-sm font-mono whitespace-pre-wrap break-words"
          {...props}
        >
          {children}
        </code>
      );
    },
  };

  const handleCopyProtection = (e: React.ClipboardEvent) => {
    e.preventDefault();
    alert("عذراً، نسخ المحادثة غير مسموح لضمان التعلم الفعال.");
  };

  return (
    <div 
      className="flex flex-col h-[calc(100vh-8rem)] select-none"
      onCopy={handleCopyProtection}
      onContextMenu={(e) => e.preventDefault()}
    >
      {keyMissing && (
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-2xl p-4 flex items-center gap-3 text-amber-800 dark:text-amber-400 text-sm mb-4">
          <Sparkles className="w-5 h-5 text-amber-500 shrink-0 select-none animate-pulse" />
          <span className="font-bold">ملاحظة أكاديمية:</span>
          <span>لم يتم العثور على مفتاح Gemini API، يتم حالياً عرض نتيجة تجريبية ومحاكاة ممتازة للذكاء الاصطناعي.</span>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 transition-colors">
          <Bot className="text-blue-600 dark:text-blue-400" />
          مساعد Gemini الذكي
        </h1>
        <button
          onClick={handleClear}
          className="text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 flex items-center gap-2 text-sm font-medium transition"
        >
          <Trash2 className="w-4 h-4" />
          مسح المحادثة
        </button>
      </div>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden transition-colors min-h-0">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                "flex gap-3 sm:gap-4 " +
                (msg.role === "user" ? "flex-row-reverse" : "")
              }
            >
              <div
                className={
                  "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 " +
                  (msg.role === "user"
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    : "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400")
                }
              >
                {msg.role === "user" ? (
                  <User className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </div>
              <div
                className={
                  "max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 py-3 sm:px-5 sm:py-4 " +
                  (msg.role === "user"
                    ? "bg-blue-600 text-white rounded-tl-none"
                    : "bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tr-none")
                }
              >
                {msg.role === "user" ? (
                  <p className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
                    {msg.text}
                  </p>
                ) : (
                  <div className="prose prose-slate dark:prose-invert prose-sm sm:prose-base prose-p:leading-relaxed max-w-none rtl:prose-p:text-right overflow-x-hidden">
                    <Markdown
                      remarkPlugins={[remarkGfm]}
                      components={markdownComponents}
                    >
                      {msg.text}
                    </Markdown>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 sm:gap-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl rounded-tr-none px-5 py-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0 transition-colors">
          <div className="flex flex-nowrap overflow-x-auto gap-2 mb-4 pb-2 scrollbar-hide snap-x">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                disabled={isLoading}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 px-3 py-1.5 rounded-full transition disabled:opacity-50 whitespace-nowrap snap-start border border-blue-100 dark:border-blue-800/30"
              >
                {q}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="تبادل الحديث مع المساعد..."
              className="flex-1 min-w-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-blue-600 text-white w-12 shrink-0 rounded-xl flex items-center justify-center hover:bg-blue-700 transition disabled:opacity-50 disabled:hover:bg-blue-600"
            >
              <Send className="w-5 h-5 rtl:rotate-180" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

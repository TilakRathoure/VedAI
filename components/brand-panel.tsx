import { MessageCircle, BookOpen, Compass } from "lucide-react";

const capabilities = [
  {
    icon: MessageCircle,
    label: "Chat",
    description: "Ask questions and get clear answers",
  },
  {
    icon: BookOpen,
    label: "Learn",
    description: "Explore ideas with guided explanations",
  },
  {
    icon: Compass,
    label: "Explore",
    description: "Think through problems together",
  },
];

export function BrandPanel() {
  return (
    <aside className="flex flex-col justify-between border-b border-white/10 bg-background px-4 py-4 sm:px-6 sm:py-5 lg:h-full lg:border-b-0 lg:border-r lg:px-10 lg:py-10">
      <div className="space-y-3 lg:space-y-6">
        <div className="space-y-2 lg:space-y-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground lg:text-xs">
            AI assistant
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            VedAI<span className="text-muted-foreground">.</span>
          </h1>
          <p className="hidden max-w-sm text-sm leading-relaxed text-muted-foreground sm:block sm:text-sm lg:text-base">
            A fast, focused chatbot powered by Google Gemini and the Vercel AI
            SDK — built for chatting, learning, and exploring with clarity.
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:hidden">
            Chat powered by Gemini — ask anything.
          </p>
        </div>

        <ul className="hidden space-y-3 lg:block">
          {capabilities.map(({ icon: Icon, label, description }) => (
            <li
              key={label}
              className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3.5 py-3"
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5">
                <Icon className="size-3.5 text-foreground" />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 hidden text-xs text-muted-foreground/70 lg:mt-0 lg:block">
        Powered by Gemini 1.5 Flash
      </p>
    </aside>
  );
}

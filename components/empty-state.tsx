import { MessageCircle } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5">
        <MessageCircle className="size-4 text-muted-foreground" />
      </span>
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">Ask anything</p>
        <p className="max-w-[240px] text-xs text-muted-foreground">
          Start a conversation — VedAI will respond in real time.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useChat, type Message } from "@ai-sdk/react";
import { Sparkles } from "lucide-react";
import { MessageList } from "@/components/message-list";
import { ChatComposer } from "@/components/chat-composer";

const greeting: Message = {
  id: "greeting",
  role: "assistant",
  content: "Hi — how can I help you today?",
};

export function ChatPanel() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    stop,
    error,
  } = useChat({ api: "api/gemini" });

  const displayMessages: Message[] = [greeting, ...messages];

  return (
    <section className="flex min-h-0 flex-1 flex-col bg-card/40">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-white/10 px-4 sm:px-6">
        <Sparkles className="size-3.5 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Chat</span>
        {isLoading && (
          <span className="ml-auto text-xs text-muted-foreground">
            Generating…
          </span>
        )}
      </div>

      <div className="min-h-0 flex-1">
        <MessageList messages={displayMessages} error={error} />
      </div>

      <ChatComposer
        input={input}
        isLoading={isLoading}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onStop={stop}
      />
    </section>
  );
}

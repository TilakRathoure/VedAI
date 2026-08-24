"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@ai-sdk/react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "@/components/message-bubble";
import { EmptyState } from "@/components/empty-state";

type MessageListProps = {
  messages: Message[];
  error?: Error | undefined;
};

export function MessageList({ messages, error }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasConversation = messages.some((m) => m.role === "user");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, error]);

  return (
    <ScrollArea className="h-full flex-1">
      <div className="flex min-h-full flex-col gap-4 px-4 py-5 sm:px-6">
        {!hasConversation ? (
          <EmptyState />
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role}
              content={message.content}
            />
          ))
        )}

        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error.message || "Something went wrong. Please try again."}
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}

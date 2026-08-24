"use client";

import { LoaderCircle, Send, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatComposerProps = {
  input: string;
  isLoading: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onStop: () => void;
};

export function ChatComposer({
  input,
  isLoading,
  onInputChange,
  onSubmit,
  onStop,
}: ChatComposerProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex items-center gap-2 border-t border-white/10 bg-card/50 px-4 py-3 sm:px-6"
    >
      <Input
        value={input}
        onChange={onInputChange}
        placeholder="Type a message..."
        className="flex-1"
        disabled={isLoading}
        autoComplete="off"
      />
      {isLoading ? (
        <Button
          type="button"
          size="icon"
          variant="secondary"
          onClick={onStop}
          aria-label="Stop generating"
        >
          <Square className="size-3.5 fill-current" />
        </Button>
      ) : (
        <Button
          type="submit"
          size="icon"
          disabled={!input.trim()}
          aria-label="Send message"
        >
          {isLoading ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
        </Button>
      )}
    </form>
  );
}

import { SiteHeader } from "@/components/site-header";
import { BrandPanel } from "@/components/brand-panel";
import { ChatPanel } from "@/components/chat-panel";

export default function Home() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <SiteHeader />
      <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="shrink-0 lg:flex lg:h-full lg:w-[380px] lg:shrink-0 xl:w-[420px]">
          <BrandPanel />
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          <ChatPanel />
        </div>
      </main>
    </div>
  );
}

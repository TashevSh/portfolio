import { FolderClosed } from "lucide-react";

import { FolderSheet } from "@/components/folder-sheet";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-5 py-20 sm:px-10">
      <section aria-labelledby="portfolio-title" className="relative isolate w-full max-w-3xl">
        <div className="relative z-10 flex h-12 w-fit items-center gap-2 rounded-t-2xl bg-[#d5cfff] px-6 text-sm font-medium sm:px-9">
          <FolderClosed aria-hidden="true" className="size-4" />
          TashevSh
        </div>
        <FolderSheet />
        <div className="relative z-10 flex flex-col items-start rounded-3xl rounded-tl-none bg-[#d5cfff] px-6 py-10 shadow-[0_12px_36px_-24px_#43377580] sm:px-12 sm:py-14">
          <h1 id="portfolio-title" className="text-[clamp(2.5rem,9vw,5.75rem)] leading-none font-semibold tracking-[-0.065em]">
            Портфолио
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-[#494361] sm:text-lg">
            Здесь скоро появятся мои работы. А пока проекты можно посмотреть на GitHub.
          </p>
          <Button asChild size="lg" className="mt-10 h-11 rounded-full px-6">
            <a href="https://github.com/TashevSh">Мой GitHub</a>
          </Button>
        </div>
      </section>
    </main>
  );
}

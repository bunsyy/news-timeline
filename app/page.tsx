import fs from "fs";
import matter from "gray-matter";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { TimelineElement, TimelineLayout } from "@/components/ui/timeline";

const timelineItems: TimelineElement[] = [
  {
    id: 1,
    date: "2025-01-01",
    title: "Timeline Item 1",
    description: (
      <div className="prose lg:prose-xl">
        <Markdown remarkPlugins={[remarkGfm]}>
          {"### Name\n __Bunsy__ \n - Bunsy"}
        </Markdown>
      </div>
    ),
  },
  {
    id: 2,
    date: "2025-01-02",
    title: "Timeline Item 2",
    description: (
      <div className="prose lg:prose-xl">
        <Markdown remarkPlugins={[remarkGfm]}>
          Description of Timeline Item 2
        </Markdown>
      </div>
    ),
  },
  {
    id: 3,
    date: "2025-01-03",
    title: "Timeline Item 3",
    description: (
      <div className="prose lg:prose-xl">
        <Markdown remarkPlugins={[remarkGfm]}>
          Description of Timeline Item 3
        </Markdown>
      </div>
    ),
  },
  {
    id: 4,
    date: "2025-01-04",
    title: "Timeline Item 4",
    description: (
      <div className="prose lg:prose-xl">
        <Markdown remarkPlugins={[remarkGfm]}>
          Description of Timeline Item 4
        </Markdown>
      </div>
    ),
  },
];

export default async function Home() {
  const filePath = `lib/contents/sample.md`;
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { content } = matter(fileContent);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="">
          {/* <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown> */}
          <TimelineLayout animate items={timelineItems} />
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
    </div>
  );
}

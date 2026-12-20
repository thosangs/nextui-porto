import type { Metadata } from "next";
import { classList, talkList } from "@/app/utils";
import { TalkType } from "@/app/types";
import { Talk } from "../components/Talk";

export const metadata: Metadata = {
  title: "Talks · Tukang Data",
  description:
    "Slides and code from talks and classes by Thosan (Seceng): big data and careers in data, dbt pipelines at PyCon, Python, web scraping and dbt classes.",
};

const Section = ({ heading, items }: { heading: string; items: TalkType[] }) => (
  <div className="flex flex-col gap-6">
    <h2 className="font-mono text-sm text-toska tracking-wide">{heading}</h2>
    {items.map((item) => (
      <Talk key={`talk-${item.title}`} {...item} />
    ))}
  </div>
);

export default function Talks() {
  return (
    <section className="flex flex-col gap-12">
      <div className="reveal">
        <h1 className="text-4xl sm:text-5xl font-bold">Talks &amp; classes</h1>
        <p className="text-gray-300 text-lg mt-3 max-w-2xl">
          Slides and code from talks and classes I&apos;ve given. Every deck opens in the
          browser.
        </p>
      </div>
      <Section heading="// Talks" items={talkList} />
      <Section heading="// Classes" items={classList} />
    </section>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";

import { Card, CardBody } from "@nextui-org/card";
import { Chip } from "@nextui-org/chip";
import { Button } from "@nextui-org/button";

import { TalkType } from "../types";

export const Talk = ({
  title,
  event,
  meta,
  description,
  tags,
  imgUrl,
  coverPre,
  coverCode,
  coverPost,
  slidesUrl,
  sourceUrl,
}: TalkType) => {
  const cover = imgUrl ? (
    <div className="relative w-full aspect-video border-2 border-white overflow-hidden">
      <Image
        src={imgUrl}
        alt={`First slide of ${title}`}
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  ) : (
    <div className="w-full aspect-video border-2 border-white bg-[#111] flex flex-col justify-center gap-2 px-5">
      {coverPre && (
        <span className="font-mono text-xs uppercase tracking-wide text-gray-500">
          {coverPre}
        </span>
      )}
      <code className="font-mono text-base sm:text-lg text-toska break-all">
        {coverCode}
      </code>
      {coverPost && (
        <span className="font-mono text-xs uppercase tracking-wide text-gray-500">
          {coverPost}
        </span>
      )}
    </div>
  );

  return (
    <Card className="reveal">
      <CardBody className="grid md:grid-cols-[2fr_3fr] gap-5 p-5 md:p-6 items-start">
        {slidesUrl ? (
          <Link
            href={slidesUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the slides for ${title}`}
            className="group block"
          >
            {cover}
          </Link>
        ) : (
          cover
        )}

        <div className="flex flex-col gap-3 min-w-0">
          <p className="font-mono text-xs text-toska uppercase tracking-wide">{event}</p>
          <h3 className="text-2xl font-bold leading-tight">{title}</h3>
          <p className="font-mono text-xs text-gray-400">{meta}</p>
          <p className="text-gray-300 text-base leading-relaxed">{description}</p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Chip key={tag} size="sm" variant="flat" className="font-mono">
                {tag}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {slidesUrl && (
              <Button
                as={Link}
                href={slidesUrl}
                target="_blank"
                rel="noopener noreferrer"
                radius="none"
                className="bg-toska text-black font-bold"
              >
                Slides&nbsp;↗
              </Button>
            )}
            {sourceUrl && (
              <Button
                as={Link}
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                radius="none"
                variant="bordered"
                className="border-2 border-white font-bold"
              >
                Source&nbsp;↗
              </Button>
            )}
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

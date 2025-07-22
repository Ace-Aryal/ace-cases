"use client";
import { caseColor } from "@/generated/prisma";
import React, { useEffect, useRef, useState } from "react";
import { AspectRatio } from "../ui/aspect-ratio";
import { cn } from "@/lib/utils";
import Image from "next/image";

function PhonePreview({
  croppedImageUrl,
  color,
}: {
  croppedImageUrl: string;
  color: caseColor;
}) {
  const [renderedDimensions, setRenderedDimensions] = useState({
    height: 0,
    width: 0,
  });
  const ref = useRef<HTMLDivElement>(null);

  const caseBackgroundColor =
    color === "blue"
      ? "bg-blue-900"
      : color === "black"
      ? "bg-zinc-950"
      : "bg-emarald-900";
  const handleResize = () => {
    if (!ref.current) {
      return;
    }
    const { height, width } = ref.current?.getBoundingClientRect();
    setRenderedDimensions({
      height,
      width,
    });
  };
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [ref.current]);
  useEffect(() => {
    handleResize();
  }, []);
  return (
    <AspectRatio ref={ref} ratio={3000 / 2001} className="relative">
      <div
        className="absolute z-20 scale-[1.0352]"
        style={{
          left:
            renderedDimensions.width / 2 -
            renderedDimensions.width / (1216 / 122),
          top: renderedDimensions.height / 6.22,
        }}
      >
        <Image
          src={croppedImageUrl}
          alt=""
          width={renderedDimensions.width / (3000 / 637)}
          height={renderedDimensions.height / (3000 / 637)}
          className={cn(
            `phone-skew relative z-20 rounded-t-[15px] rounded-b-[10px] md:rounded-t-[30px]
           md:rounded-b-[20px]`,
            caseBackgroundColor
          )}
        />
      </div>
      <div className="relative h-full w-full z-40">
        <Image
          width={224}
          height={457}
          src="/clearphone.png"
          alt="phone"
          className="pointer-events-none h-full w-full antialiased rounded-md"
        />
      </div>
    </AspectRatio>
  );
}

export default PhonePreview;

import { caseColor } from "@/generated/prisma";
import React, { useRef, useState } from "react";
import { AspectRatio } from "../ui/aspect-ratio";

function PhoneReview({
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
  return (
    <AspectRatio ref={ref} ratio={3000 / 2001} className="relative">
      <div
        className="absolute z-20 scale-[1.0352]"
        style={{
          left: renderedDimensions.width / 2,
        }}
      ></div>
    </AspectRatio>
  );
}

export default PhoneReview;

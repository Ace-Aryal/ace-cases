"use client";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import NextImage from "next/image";
import { Rnd } from "react-rnd";
import React from "react";
import HandleComponent from "./handle-component";
type DesignConfiguratorProps = {
  publicId: string;
  imageURL: string;
  imageDimensions: {
    width: number;
    height: number;
  };
};
function DesignConfigurator({
  publicId,
  imageDimensions,
  imageURL,
}: DesignConfiguratorProps) {
  return (
    <div className="relative mt-20 grid grid-cols-3 mb-20 pb-20">
      <div
        className="relative h-[37.5rem] overflow-hidden col-span-2 w-full max-w-4xl flex items-center 
      justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center focus:outline-none
      focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <div className="relative w-60 bg-opacity-50 pointer-events-none aspect-[896/1831]">
          {/* image container */}
          <AspectRatio
            ratio={896 / 1831}
            className="pointer-events-none relative z-50 aspect-[896/1831] w-full"
          >
            <NextImage
              fill
              alt="phone-image"
              src="/phone-template.png"
              className="pointer-events-none z-50 select-none"
            />
          </AspectRatio>
          <div
            className="absolute  z-40 inset-0 left-[3px] top-px bottom-px right-[3px] rounded-[32px]
          shadow-[0_0_0_99999px_rgba(229,231,235,0.6)]"
          />
          <div
            className={cn(
              "absolute inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px] ",
              `bg-zinc-900`
            )}
          />
        </div>
        <Rnd
          default={{
            x: 150,
            y: 205,
            height: imageDimensions.height / 4,
            width: imageDimensions.width / 4,
          }}
          lockAspectRatio
          resizeHandleComponent={{
            bottomLeft: <HandleComponent />,
            bottomRight: <HandleComponent />,
            topLeft: <HandleComponent />,
            topRight: <HandleComponent />,
          }}
          className="absolute border-[3px] z-20 border-primary"
        >
          <div className="relative w-full h-full">
            <NextImage
              src={imageURL}
              fill
              alt="your image"
              className="pointer-events-none"
            />
          </div>
        </Rnd>
      </div>
    </div>
  );
}

export default DesignConfigurator;

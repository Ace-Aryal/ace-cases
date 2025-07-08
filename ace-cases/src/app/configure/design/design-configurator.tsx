"use client";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import NextImage from "next/image";
import { Rnd } from "react-rnd";
import React, { useState } from "react";
import HandleComponent from "./handle-component";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Radio, RadioGroup } from "@headlessui/react";
import { COLORS } from "@/validators/options-validartor";
import { Label } from "@/components/ui/label";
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
  const [option, setOption] = useState<{ color: (typeof COLORS)[number] }>({
    color: COLORS[0],
  });
  const bgColorMap = {
    "zinc-900": "bg-zinc-900",
    "blue-950": "bg-blue-950",
    "rose-950": "bg-rose-950",
  };
  const borderColorMap = {
    "zinc-900": "border-zinc-900",
    "blue-950": "border-blue-950",
    "rose-950": "border-rose-950",
  };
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
            // phone case bg
            className={cn(
              "absolute inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px] ",
              `${bgColorMap[option.color.tw]}`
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
      <div className="h-[37.5rem] flex flex-col bg-white">
        <ScrollArea className="relative flex-1 overflow-auto">
          <div
            aria-hidden
            className="absolute z-10 inset-x-0 bottom-0 h-12  bg-gradient-to-t from-white pointer-events-auto"
          />
          <div className="px-8 pt-12 pb-8">
            <h2 className="tracking-tight font-bold text-3xl">
              Customize your case
            </h2>
            <div className="h-px bg-zinc-200 my-6" />
            <div className="relative mt-4 h-full flex flex-col justify-between">
              <RadioGroup
                value={option.color}
                onChange={(val) => {
                  setOption((prevVal) => ({
                    ...prevVal,
                    color: val,
                  }));
                }}
              >
                <Label>Color : {option.color.label}</Label>
                <div className="mt-3 flex gap-3 items-center space-x-3">
                  {COLORS.map((color) => (
                    <Radio
                      key={color.value}
                      value={color}
                      className={({ checked }) =>
                        cn(
                          ` -m-0.5 flex cursor-pointer items-center justify-center rounded-full 
                        p-0.5  active:ring-0 focus:ring-0 active:outline-none focus:outline-none border-2
                        border-transparent hover:border-${color.tw} focus:border-${color.tw}`,
                          { [`${borderColorMap[color.tw]}`]: checked }
                        )
                      }
                    >
                      <span
                        className={cn(
                          `${bgColorMap[color.tw]}`,
                          "h-8 w-8 rounded-full border border-black border-opacity-10"
                        )}
                      ></span>
                    </Radio>
                  ))}
                </div>
              </RadioGroup>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

export default DesignConfigurator;

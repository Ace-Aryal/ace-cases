// besides initial data fetching all the client side code lives here
"use client";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn, formatPrice } from "@/lib/utils";
import NextImage from "next/image";
import { Rnd } from "react-rnd";
import React, { useRef, useState, useTransition } from "react";
import HandleComponent from "./handle-component";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Description, Radio, RadioGroup } from "@headlessui/react";
import {
  COLORS,
  FINISHES,
  MATERIALS,
  MODELS,
} from "@/validators/options-validartor";
import { Label } from "@/components/ui/label";
import { Label as HeadlessLabel } from "@headlessui/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, ChevronsUpDown, Info, Loader2 } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import {
  SaveConfigArgs,
  saveConfig as updateDb,
} from "@/app/configure/design/actions";
import { useRouter } from "next/navigation";
type DesignConfiguratorProps = {
  publicId: string;
  imageURL: string;
  imageDimensions: {
    width: number;
    height: number;
  };
};
export const bgColorMap = {
  "zinc-900": "bg-zinc-900",
  "blue-600": "bg-blue-900",
  "emerald-600": "bg-emerald-800",
};
export const borderColorMap = {
  "zinc-900": "border-zinc-900",
  "blue-600": "border-blue-900",
  "emerald-600": "border-emerald-800",
};
function DesignConfigurator({
  publicId,
  imageDimensions,
  imageURL,
}: DesignConfiguratorProps) {
  const [option, setOption] = useState<{
    color: (typeof COLORS)[number]; // syntax to get a element type form an typed array
    model: (typeof MODELS.options)[number];
    material: (typeof MATERIALS.options)[number];
    finish: (typeof FINISHES.options)[number];
  }>({
    color: COLORS[0],
    model: MODELS.options[0],
    material: MATERIALS.options[0],
    finish: FINISHES.options[0],
  });

  const [renderdDimension, setRenderdDimension] = useState({
    width: imageDimensions.width / 4,
    height: imageDimensions.height / 4,
  });
  const [renderedPosition, setRenderdPosition] = useState({
    x: 150,
    y: 205,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneCaseRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { mutate: saveConfigs } = useMutation({
    mutationKey: ["save-config"],
    mutationFn: async ({
      color,
      finish,
      model,
      material,
      configId,
    }: Omit<SaveConfigArgs, "croppedImageUrl" | "croppedImagePublicId">) => {
      const { croppedImageUrl, croppedImagePublicId } =
        await saveConfiguration(); // updates the configs
      if (!croppedImageUrl || !croppedImagePublicId) {
        throw new Error("No url found");
      }
      await updateDb({
        color,
        finish,
        model,
        material,
        configId,
        croppedImagePublicId,
        croppedImageUrl: croppedImageUrl,
      });
    },
    onError: () => {
      toast.error("Error Uploading image");
    },
    onSuccess: () => {
      toast.success("Configuration saved sucessfully !");
      router.push(`/configure/preview?id=${publicId}`);
    },
    onSettled: () => {
      setIsSubmitting(false);
    },
  });
  async function saveConfiguration() {
    setIsSubmitting(true);
    try {
      const {
        left: caseLeft,
        top: caseTop,
        width,
        height,
      } = phoneCaseRef.current!.getBoundingClientRect(); // we assert that that ref.current exists and handle null at runtime
      const { left: conatinerLeft, top: containerTop } =
        containerRef.current!.getBoundingClientRect();
      const leftOffset = caseLeft - conatinerLeft;
      const topOffset = caseTop - containerTop;

      const actualX = renderedPosition.x - leftOffset;
      const actualY = renderedPosition.y - topOffset;

      const canvas = document.createElement("canvas");

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      const userImage = new Image();
      userImage.crossOrigin = "anonymous";
      userImage.src = imageURL;
      await new Promise((resolve) => (userImage.onload = resolve)); // wanit until the image created and passed url to is loaded
      ctx?.drawImage(
        userImage,
        actualX,
        actualY,
        renderdDimension.width,
        renderdDimension.height
      );
      const base64 = canvas.toDataURL();
      const base64Data = base64.split(",")[1]; // ignoring unwanted metadata
      const blob = base64ToBlob(base64Data, "image/png"); //HTML canvas -> base64string -> blob (like image.png with binary data for image)
      const file = new File([blob], "filename.png", { type: "image/png" });
      const formData = new FormData();
      formData.append("file", file);
      formData.append("publicId", publicId);
      const response = await fetch("/api/images/upload-design", {
        method: "POST",
        body: formData,
      });
      if (!response.ok || response.status === 500) {
        return {
          croppedImageUrl: null,
          croppedImagePublicId: null,
        };
      }
      const data: {
        croppedImageUrl: string;
        publicId: string;
      } = await response.json();

      return {
        croppedImageUrl: data.croppedImageUrl,
        croppedImagePublicId: data.publicId,
      };
    } catch (error) {
      console.error(error);
      return {
        croppedImageUrl: null,
        croppedImagePublicId: null,
      };
    }
  }
  function base64ToBlob(base64: string, mimeType: string) {
    const byteCharaters = atob(base64);
    const byteNumbers = new Array(byteCharaters.length);
    for (let i = 0; i < byteCharaters.length; i++) {
      byteNumbers[i] = byteCharaters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }
  return (
    <>
      <div className="relative mt-20 grid grid-cols-1 lg:grid-cols-3  mb-20 pb-20">
        <div
          ref={containerRef}
          className="relative h-[37.5rem] overflow-hidden col-span-2 w-full max-w-4xl flex items-center 
      justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center focus:outline-none
      focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <div className="relative w-60 bg-opacity-50 pointer-events-none aspect-[896/1831]">
            {/* image container */}
            <AspectRatio
              ref={phoneCaseRef}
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
            onResize={(_, __, ref, ___, { x, y }) => {
              setRenderdDimension({
                // 50px-> 50 so split
                height: parseInt(ref.style.height.slice(0, -2)),
                width: parseInt(ref.style.width.slice(0, -2)),
              });
              setRenderdPosition({
                x,
                y,
              });
            }}
            onDrag={(_, data) => {
              const { x, y } = data;
              setRenderdPosition({
                x,
                y,
              });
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

        {/* right area */}
        <div className="h-[37.5rem] w-full col-span-full lg:col-span-1 flex flex-col bg-white">
          <ScrollArea className="relative flex-1 overflow-auto my-8 sm:my-0">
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
                <div className="flex flex-col gap-5">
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
                  <div className="relative flex flex-col gap-3 w-full">
                    <Label>Model</Label>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="flex justify-between w-full"
                        >
                          {option.model.label}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <Command>
                          <CommandInput
                            placeholder="Search phone model..."
                            className="h-10"
                          />
                          <CommandList>
                            <CommandEmpty>No framework found.</CommandEmpty>
                            <CommandGroup>
                              {MODELS.options.map((model) => (
                                <CommandItem
                                  key={model.value}
                                  value={model.value}
                                  className={cn("", {
                                    "bg-gray-200":
                                      option.model.value === model.value,
                                  })}
                                  onSelect={() => {
                                    setOption((prev) => ({ ...prev, model }));
                                  }}
                                >
                                  {model.label}
                                  <Check
                                    className={cn(
                                      "ml-auto",
                                      option.model.value === model.value
                                        ? "opacity-100"
                                        : "opacity-0"
                                    )}
                                  />
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  {[MATERIALS, FINISHES].map(
                    ({ name, options: selectableOptions }) => (
                      <RadioGroup
                        key={name}
                        value={option[name]}
                        onChange={(val) => {
                          setOption((prev) => ({
                            ...prev,
                            [name]: val,
                          }));
                        }}
                      >
                        <Label className="captialize">{name}</Label>
                        <div className="mt-3 space-y-4">
                          {selectableOptions.map((option) => (
                            <Radio
                              key={option.value}
                              value={option}
                              className={({ checked }) =>
                                cn(
                                  `relative block cursor-pointer rounded-lg bg-white px-6 py-4 shadow-sm 
                                border-2 border-zinc-200 focus:outline-none ring-0 focus:ring-zero outline-none *:
                                sm:flex sm:justify-between
                                `,
                                  {
                                    "border-primary": checked,
                                  }
                                )
                              }
                            >
                              <span className="flex items-center">
                                <span className="flex flex-col text-sm">
                                  <HeadlessLabel
                                    as="span"
                                    className="font-medium text-gray-900"
                                  >
                                    {option.label}
                                  </HeadlessLabel>
                                  {option.description ? (
                                    <Description
                                      as="span"
                                      className="text-gray-500"
                                    >
                                      <span className="block sm:inline">
                                        {option.description}
                                      </span>
                                    </Description>
                                  ) : null}
                                </span>
                              </span>
                              <Description
                                as="span"
                                className="mt-2 flex text-sm sm:ml-4"
                              >
                                <span className="font-medium text-gray-900">
                                  {formatPrice(option.price)}
                                </span>
                              </Description>
                            </Radio>
                          ))}
                        </div>
                      </RadioGroup>
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollArea>
          <div className="w-full p-8 h-16 bg-white">
            <div className="h-px w-full bg-zinc-200 " />
            <div className=" w-full flex justify-end items-center">
              <div className="w-full flex gap-6 items-center">
                <p className="font-medium whitespace-nowrap py-2">
                  {formatPrice(option.material.price + option.finish.price)}
                </p>
                <Button
                  disabled={isSubmitting || isPending}
                  onClick={() =>
                    saveConfigs({
                      configId: publicId,
                      color: option.color.value,
                      finish: option.finish.value,
                      material: option.material.value,
                      model: option.model.value,
                    })
                  }
                  size="sm"
                  className="flex items-center grow"
                >
                  {isPending ? (
                    "Redirecting..."
                  ) : isSubmitting ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Continue <ArrowRight className="h-4 w-4 ml-1.5 inline" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex  max-w-full justify-center sm:items-center gap-1 py-4 ">
        <Info className="h-4 w-4 text-green-600" />
        <p className=" text-xs font-medium text-center ">
          The above case is for design purpose only, you will be delivered your
          selected model's phone case.
        </p>
      </div>
    </>
  );
}

export default DesignConfigurator;

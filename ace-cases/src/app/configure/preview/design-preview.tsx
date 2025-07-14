"use client";
import Phone from "@/components/organisms/phone";
import { configuration, ShippingAddress, User } from "@/generated/prisma";
import { COLORS, MODELS } from "@/validators/options-validartor";
import React, { useEffect, useState } from "react";
const confettiConfig = {
  angle: 90,
  spread: 360,
  startVelocity: 40,
  elementCount: 200,
  dragFriction: 0.12,
  duration: 3000,
  stagger: 2,
  width: "17px",
  height: "10px",
  perspective: "909px",
  colors: ["#a864fd", "#29cdff", "#78ff44", "#ff718d", "#fdff6a"],
};
import Confetti from "react-dom-confetti";
import { bgColorMap } from "../design/design-configurator";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Info,
  Loader2,
  Minus,
  Plus,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PRODUCT_PRICES } from "@/config/products";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Label } from "@radix-ui/react-label";
import { useForm } from "react-hook-form";
import { Select, SelectItem } from "@/components/ui/select";
function DesignPreview({
  configuration,
  shippingAddress,
}: {
  configuration: configuration;
  shippingAddress: ShippingAddress | null | undefined;
}) {
  const { color = "black", model, finish, material } = configuration;

  //   explode confetti as we get to preview page
  const [showConfetti, setShowConfetti] = useState(false);
  const [noOfCases, setNoOfCases] = useState(1);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const tw =
    COLORS.find((supportedColor) => supportedColor.value === color)?.tw ??
    "zinc-900";
  useEffect(() => {
    setShowConfetti(true);
  });

  const { label: ModelLabel } = MODELS.options.find(
    ({ value }) => value === model
  )!;
  const bgClassName = bgColorMap[tw];
  let totalprice = PRODUCT_PRICES.material[material!];
  if (finish === "textured") {
    totalprice += PRODUCT_PRICES.finished.textured;
  }
  totalprice *= noOfCases;
  const isCheckingOut = false;
  const {} = useMutation({
    mutationKey: ["get-checkout-session"],
    mutationFn: async () => {
      console.log("hello");
    },
  });

  return (
    <>
      {/* only for decoration purpose : confetti */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden flex  justify-center"
      >
        <Confetti active={showConfetti} config={confettiConfig} />
      </div>
      <div
        className="mt-20 grid  grid-cols-1 text-sm sm:grid-cols-12 sm:grid-rows-1
         sm:gap-x-6 md:gap-x-8 lg:gap-x-12"
      >
        <div className="sm:col-span-4 md:col-span-3 md:row-span-2 md:row-end-2">
          <Phone
            imgSrc={configuration.croppedImageurl!}
            className={bgClassName}
          />
        </div>
        <div className="mt-6 sm:col-span-9 sm:mt-0 md:row-end-1">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900">
            Your {ModelLabel} Case
          </h3>
          <div className="mt-3 flex items-center gap-1.5 text-base">
            <Check className="h-4 w-4 text-green-500" />
            In stock and ready to ship
          </div>
        </div>
        <div className="sm:col-span-12 md:col-span-9 text-base">
          <div className="grid grid-cols-1 gap-y-8 border-b border-gray-200 py-8 sm:grid-cols-2 sm:gap-x-6 sm:py-6 md:py-10">
            <div>
              <p className="font-medium text-zinc-950">Highlights</p>
              <ol className="mt-3 text-zinc-700 list-disc list-inside">
                <li>
                  High quality durable{" "}
                  <span className=" font-semibold">{material}</span>
                </li>
                <li>Scratch and fingerprint resistance coating</li>
                <li>Wireless charging compatible</li>
                <li>Shock absorption</li>
                <li>Grip texture</li>

                <li>1 year of print warranty</li>
                {/* may have to reduce to 6 months acc to print qualtity */}
                <li>Eco friendly packaging</li>
              </ol>
            </div>
            <div className="flex flex-col">
              <h3 className="font-medium text-zinc-950">Shipping Address</h3>
              <div>
                <Label>Province</Label>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <div className="bg-gray-50 p-6 sm:rounded-lg sm:p-8">
              <div className="flow-root text-sm">
                <div className="flex items-center justify-between py-1 mt-2">
                  <p className="text-gray-600 capitalize">Quantity</p>
                  <div className="flex ">
                    <Button
                      onClick={() => {
                        if (noOfCases > 1) {
                          setNoOfCases((prev) => prev - 1);
                        } else {
                          toast.error("Minimum number of items reached");
                        }
                      }}
                    >
                      <Minus />
                    </Button>
                    <input
                      className="text-center px-2"
                      value={noOfCases}
                      type="number"
                      disabled
                      max={10}
                      min={1}
                      name=""
                      id=""
                      onChange={(e) => {
                        const number = Number(e.target.value);
                        if (number < 1) {
                          return toast.error("Minimum quantity is 1 case");
                        }
                        if (number > 10) {
                          return toast.error("Maximum quantity is 10 case");
                        }
                        setNoOfCases(number);
                      }}
                    />
                    <Button
                      onClick={() => {
                        if (noOfCases < 10) {
                          setNoOfCases((prev) => prev + 1);
                        } else {
                          toast.error("Maximum number of items reached");
                        }
                      }}
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between py-1 mt-2">
                  <p className="text-gray-600 capitalize">Base Price</p>
                  <p className="font-medium text-gray-900">
                    {formatPrice(PRODUCT_PRICES.material[material!])}
                  </p>
                </div>
                {finish === "textured" && (
                  <div className="flex items-center justify-between py-1 mt-2">
                    <p className="text-gray-600">Finish Price</p>
                    <p className="font-medium text-gray-900">
                      {formatPrice(PRODUCT_PRICES.finished.textured)}
                    </p>
                  </div>
                )}
                <div className="my-2 h-px bg-gray-200" />
                <div className="flex items-center justify-between py-2">
                  <p className="text-gray-900 font-semibold">Order total</p>
                  <p className="font-semibold text-gray-900">
                    {formatPrice(totalprice)}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex mt-8 justify-end pb-12">
              <Button
                isLoading={isCheckingOut}
                disabled={isCheckingOut}
                className="px-4 sm:px-6 lg:px-8"
              >
                Check out
                <ArrowRight className="h-4 w-4 ml-1.5 inline" />
              </Button>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="flex  max-w-full justify-center items-center gap-1 py-4 pt-24">
        <Info className="h-4 w-4 text-green-600" />
        <p className=" text-xs font-medium text-center ">
          The above case displayed is for preview purpose only, you will be
          delivered your selected model's phone case.
        </p>
      </div>
    </>
  );
}

export default DesignPreview;

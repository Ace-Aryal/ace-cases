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
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { formatPrice, NEPALMOBILEREGEX } from "@/lib/utils";
import { PRODUCT_PRICES } from "@/config/products";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Label } from "@radix-ui/react-label";
import { Controller, useForm } from "react-hook-form";
import { Select, SelectItem } from "@/components/ui/select";
import { ComboboxRHF } from "@/components/organisms/combo-box";
import { PROVINCES } from "@/config/location";
import {
  citySchema,
  CitySchema,
  localLevelsSchema,
  LocalLevelsSchema,
  provinceSchema,
  ProvinceSchema,
} from "@/validators/location-validators";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import z from "zod";
import { capitalize } from "@/lib/capitalize";
import { zodResolver } from "@hookform/resolvers/zod";
import { addToCartServerAction, createCheckoutSession } from "./actions";
import { useRouter } from "next/navigation";
function DesignPreview({
  configuration,
  shippingAddress,
  userId,
}: {
  configuration: configuration;
  shippingAddress: ShippingAddress | null | undefined;
  userId: string;
}) {
  const { color = "black", model, finish, material } = configuration;

  //   explode confetti as we get to preview page

  const [showConfetti, setShowConfetti] = useState(false);
  const [noOfCases, setNoOfCases] = useState(1);
  const shippingAddressSchema = z.object({
    receiverName: z.string().min(3, "Enter valid name"),
    province: provinceSchema,
    city: citySchema,
    localLevel: localLevelsSchema,
    street: z.string().min(3, "Street is Required"),
    address: z.string().min(5, "Address is Required"),
    phoneNumber: z
      .string()
      .regex(NEPALMOBILEREGEX, "Invalid Nepal mobile number"),
  });
  type ShippingAddressSchema = z.infer<typeof shippingAddressSchema>;
  const defaultShippingAddress = shippingAddress
    ? {
        province: {
          value: shippingAddress.province,
          label: capitalize(shippingAddress.province),
        },

        city: {
          value: shippingAddress.city,
          label: capitalize(shippingAddress.city),
        },

        localLevel: {
          value: shippingAddress.localLevel,
          label: capitalize(shippingAddress.localLevel),
        },
        street: shippingAddress.street, // not lowecased
        address: shippingAddress.address,
        phoneNumber: shippingAddress.phoneNumber,
      }
    : {
        province: {
          label: "",
          value: "",
        },
        city: { label: "", value: "", deliveryCharge: 0 },
        localLevel: {
          label: "",
          value: "",
        },
      };
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting: isCheckingOut },
  } = useForm<ShippingAddressSchema>({
    defaultValues: defaultShippingAddress,
    resolver: zodResolver(shippingAddressSchema),
  });
  const allValues = watch();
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
  totalprice = totalprice * noOfCases + allValues.city.deliveryCharge;
  const router = useRouter();
  const { mutate: handleCheckout, isPending } = useMutation({
    mutationKey: ["get-checkout-session"],
    mutationFn: async (formData: ShippingAddressSchema) => {
      const validationResult = z.safeParse(shippingAddressSchema, formData);

      if (!validationResult.success) {
        throw new Error("Please make sure your shipping address is configured");
      }
      const {
        province,
        city,
        localLevel,
        address,
        street,
        phoneNumber,
        receiverName,
      } = formData;

      const { esewa: paymentData, order } = await createCheckoutSession({
        configId: configuration.id,
        noOfItems: noOfCases,
        shippingAddress: {
          receiverName,
          province: province.value,
          city: city.value,
          deliveryCharge: city.deliveryCharge,
          localLevel: localLevel.value,
          address,
          street,
          phoneNumber,
        },
      });
      if (!order.id) {
        throw new Error("Failed to create order");
      }
      if (!paymentData.signature) {
        throw new Error("Error inititating eSewa payment");
      }
      toast.success("Redirecting to eSewa payment gateway");
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";

      const esewaPayload = {
        amount: paymentData.amount,
        tax_amount: paymentData.tax_amount,
        total_amount: paymentData.total_amount,
        transaction_uuid: paymentData.transaction_uuid,
        product_code: paymentData.product_code,
        product_service_charge: paymentData.product_service_charge,
        product_delivery_charge: paymentData.product_delivery_charge,
        success_url: paymentData.success_url,
        failure_url: paymentData.failure_url,
        signed_field_names: paymentData.signed_field_names,
        signature: paymentData.signature,
      };
      Object.entries(esewaPayload).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
    },
    onSuccess: () => {
      router.refresh();
      toast.success("Order placed sucessfully");
    },
    onError: (error) => {
      console.error(error);
      toast.error("Error: " + error.message);
    },
  });
  const { mutate: addToCart, isPending: isAddingToCart } = useMutation({
    mutationKey: ["add-to-cart"],
    mutationFn: async () => {
      const cartData = await addToCartServerAction({
        configurationId: configuration.id,
        userId,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      router.refresh();
      toast.success("Sucessfully added item to cart");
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
        className="mt-20 flex flex-col items-center md:items-start md:grid   text-sm md:grid-cols-12 sm:grid-rows-1
         sm:gap-x-6 md:gap-x-8 lg:gap-x-12"
      >
        <div className="sm:col-span-4 md:col-span-4 md:row-span-2 md:row-end-2">
          <Phone
            imgSrc={configuration.croppedImageurl!}
            className={`${bgClassName} max-w-[300px]`}
          />
        </div>
        <div className="mt-6 sm:col-span-9 sm:mt-0 md:row-end-1">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900">
            Your {ModelLabel} Case
          </h3>
          <div className="mt-3 flex items-center gap-1.5 text-base">
            <Check className="h-4 w-4 text-green-500" />
            In stock and ready to print
          </div>
        </div>
        <div className="sm:col-span-12 md:col-span-9 text-base">
          <div className="grid grid-cols-1 w- gap-y-8  py-8 lg:grid-cols-2 sm:gap-x-6 sm:py-6 md:py-10">
            <div className="pt-3">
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
            {/* shipping form */}
            <div className="flex w-full text-sm flex-col bg-gray-50 p-3 rounded-lg border-1 border-gray-200">
              <h3 className="font-medium text-md text-zinc-950 mb-4">
                Shipping Address
              </h3>

              <div className="flex flex-col space-y-2 ">
                <div className="flex justify-between items-center space-x-3">
                  <Label>Receiver</Label>
                  <Input
                    {...register("receiverName")}
                    className="w-[240px] bg-white"
                    placeholder="Enter local street/area"
                  />
                </div>
                {errors?.receiverName && (
                  <p className="text-sm text-red-600 ">
                    {errors.receiverName?.message}
                  </p>
                )}
                <div className="flex justify-between items-center space-x-3">
                  <Label>Phone No.</Label>
                  <Input
                    type="number"
                    {...register("phoneNumber")}
                    className="w-[240px] bg-white"
                    placeholder="Enter your phone number "
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="text-sm text-red-600 items-center space-x-3">
                    {errors.phoneNumber?.message}
                  </p>
                )}
                <div className="flex justify-between ">
                  <Label>Province</Label>

                  <Controller
                    name="province"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <ComboboxRHF
                        placeholder="Select povince..."
                        onChange={(val) => {
                          setValue("city", {
                            label: "",
                            value: "",
                            deliveryCharge: 0,
                            localLevels: [],
                          });
                          setValue("localLevel", {
                            label: "",
                            value: "",
                          });
                          field.onChange(val);
                        }}
                        value={
                          field.value || {
                            label: "",
                            value: "",
                          }
                        }
                        itemsArray={PROVINCES}
                      />
                    )}
                  />
                </div>
                {errors.province?.value?.message && (
                  <p className="text-sm text-red-600 ">
                    {errors.province?.value.message}
                  </p>
                )}

                <div className="flex justify-between items-center space-x-3">
                  {" "}
                  <Label>City</Label>
                  <Controller
                    name="city"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => {
                      return (
                        <ComboboxRHF
                          placeholder="Select district/city..."
                          onChange={(val) => {
                            field.onChange(val);
                            setValue("localLevel", {
                              label: "",
                              value: "",
                            });
                          }}
                          value={
                            field.value || {
                              label: "",
                              value: "",
                            }
                          }
                          itemsArray={
                            allValues.province?.cities || [
                              {
                                label: "",
                                value: "",
                              },
                            ]
                          }
                        />
                      );
                    }}
                  />
                </div>
                {errors.city?.value?.message && (
                  <p className="text-sm text-red-600 ">
                    {errors.city?.value.message}
                  </p>
                )}
                <div className="flex justify-between items-center space-x-3">
                  {" "}
                  <Label>Local level</Label>
                  <Controller
                    name="localLevel"
                    control={control}
                    render={({ field }) => (
                      <ComboboxRHF
                        placeholder="Select local level..."
                        onChange={field.onChange}
                        value={
                          field.value || {
                            label: "",
                            value: "",
                          }
                        }
                        itemsArray={
                          allValues.city?.localLevels || [
                            {
                              label: "",
                              value: "",
                            },
                          ]
                        }
                      />
                    )}
                  />
                </div>
                {errors.localLevel?.value?.message && (
                  <p className="text-sm text-red-600 ">
                    {errors.localLevel?.value.message}
                  </p>
                )}
                <div className="flex justify-between items-center space-x-3">
                  <Label>Street</Label>
                  <Input
                    {...register("street")}
                    className="w-[240px] bg-white"
                    placeholder="Enter local street/area"
                  />
                </div>
                {errors.street && (
                  <p className="text-sm text-red-600 ">
                    {errors.street?.message}
                  </p>
                )}
                <div className="flex justify-between space-x-3">
                  <Label>Address</Label>
                  <Textarea
                    {...register("address")}
                    className="w-[240px] bg-white"
                    placeholder="Enter full address with landmarks e.g.  Lainchaur Katmnandu, infront of Malla Hotel "
                  />
                </div>
                {errors.address && (
                  <p className="text-sm text-red-600 ">
                    {errors.address?.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 w-full   col-span-full">
          <div className="bg-gray-50 p-6 rounded-lg sm:p-8 border border-gray-200">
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
              <div className="flex items-center justify-between py-1 mt-2">
                <p className="text-gray-600 capitalize">Delivery Charge</p>
                <p className="font-medium text-gray-900">
                  {formatPrice(allValues.city.deliveryCharge)}
                </p>
              </div>
              <div className="my-2 h-px bg-gray-200" />
              <div className="flex items-center justify-between py-2">
                <p className="text-gray-900 font-semibold">Order total</p>
                <p className="font-semibold text-gray-900">
                  {formatPrice(totalprice)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-8 justify-end pb-12">
            <Button
              onClick={() => addToCart()}
              isLoading={isAddingToCart}
              disabled={isAddingToCart}
              className="px-4 sm:px-6 lg:px-8"
            >
              Add To Cart
              <ShoppingCart className="h-4 w-4 ml-1.5 inline" />
            </Button>{" "}
            <Button
              onClick={handleSubmit((shippingAddressData) =>
                handleCheckout(shippingAddressData)
              )}
              isLoading={isCheckingOut || isPending}
              disabled={isCheckingOut || isPending}
              className="px-4 sm:px-6 lg:px-8"
            >
              Check out
              <ShoppingBag className="h-4 w-4 ml-1.5 inline" />
            </Button>{" "}
          </div>
        </div>
      </div>
      <div className="flex  max-w-full justify-center sm:items-center gap-1 py-4 pt-24">
        <Info className="h-4 w-4 text-green-600" />
        <p className=" text-xs font-medium text-center ">
          The above case displayed is for preview purpose only, you will be
          delivered your selected model's phone case with high quality image you
          uploaded.
        </p>
      </div>
    </>
  );
}

export default DesignPreview;

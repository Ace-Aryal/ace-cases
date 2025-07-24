import MaxWidthComponent from "@/components/containers/max-width-container";
import Phone from "@/components/organisms/phone";
import { Reviews } from "@/components/organisms/reviews";
import { Icons } from "@/components/templates/icons";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  return (
    <div>
      <section>
        <MaxWidthComponent
          className="pt-4 sm:pt-10 pb-24 lg:grid lg:grid-cols-3 sm:pb-32 lg:space-x-0
       xl:space-x-8 lg:pt-24 xl:pt-32 lg:pb-52"
        >
          <div className="mx-auto relative col-span-2 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="absolute left-0 -top-20 hidden w-28 lg:block">
              <Image
                priority
                height={200}
                width={200}
                alt="Landing page decorative image"
                src="/snake-1.png"
                className="w-full"
              />
            </div>
            <h1
              className="w-fit relative tracking-tight text-balance  sm:mt-16 font-bold 
        !leading-tight text-gray-900 text-5xl  md:text-6xl lg:text-7xl"
            >
              Your Image on a{" "}
              <span className="bg-green-600 px-2  text-white">Custom</span>
              Phone Case
            </h1>
            <p className="mt-8 text-lg lg:pr-10 max-w-prose text-center lg:text-left text-balance md:text-wrap">
              Acecases custom case is a signature piece{" "}
              <span className="font-semibold">
                {" "}
                designed by you, curated by us,{" "}
              </span>
              and made to be treasured forever. Uniquely yours from start to
              finish.
            </p>
            <ul className="mt-8 space-y-2 text-left font-medium flex flex-col items-center sm:items-start">
              <div className="space-y-2">
                <li className="flex gap-1.5 items-center text-left ">
                  <Check className="text-green-600 h-5 w-5 shrink-0" />
                  High-quality,durable material
                </li>
                <li className="flex gap-1.5 items-center text-left">
                  <Check className="text-green-600 h-5 w-5 shrink-0" />1 year
                  print guarantee
                </li>
                <li className="flex gap-1.5 items-center text-left">
                  <Check className="text-green-600 h-5 w-5 shrink-0" />
                  All modern smartphones supported
                </li>
              </div>
            </ul>
            <div className="mt-12 flex flex-col sm:flex-row items-center   gap-5">
              <div className="flex -space-x-4">
                <Image
                  width={40}
                  height={40}
                  src="/users/user-1.png"
                  className="rounded-full object-cover h-10 w-10 ring-2 ring-slate-200"
                  alt="user-image"
                />
                <Image
                  width={40}
                  height={40}
                  src="/users/user-2.png"
                  className="rounded-full object-cover h-10 w-10 ring-2 ring-slate-200"
                  alt="user-image"
                />
                <Image
                  width={40}
                  height={40}
                  src="/users/user-3.png"
                  className="rounded-full object-cover h-10 w-10 ring-2 ring-slate-200"
                  alt="user-image"
                />
                <Image
                  width={40}
                  height={40}
                  src="/users/user-4.jpg"
                  className="rounded-full object-cover h-10 w-10 ring-2 ring-slate-200"
                  alt="user-image"
                />
                <Image
                  width={40}
                  height={40}
                  src="/users/user-5.jpg"
                  className="rounded-full object-cover h-10 w-10 ring-2 ring-slate-200"
                  alt="user-image"
                />
              </div>
              <div className="flex mt-2 flex-col justify-between items-center sm:items-start">
                <div className="flex gap-0.5">
                  <Star className="text-green-600 h-4 w-4 fill-green-600" />
                  <Star className="text-green-600 h-4 w-4 fill-green-600" />
                  <Star className="text-green-600 h-4 w-4 fill-green-600" />
                  <Star className="text-green-600 h-4 w-4 fill-green-600" />
                  <Star className="text-green-600 h-4 w-4 fill-green-600" />
                </div>
                <p>
                  <span className="font-semibold">1,500</span> happy customers
                </p>
              </div>
            </div>
            <Link href="/configure/upload" className="mx-auto mt-8 sm:hidden">
              <Button>
                Create my case <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </Link>
          </div>
          <div
            className="col-span-full lg:col-span-1 w-full flex justify-center px:8 sm:px-16 md:px-0 mt-32 
      lg:mx-0 lg:mt-20 h-fit"
          >
            <div className="relative md:max-w-xl">
              <Image
                priority
                fill
                src="/your-image.png"
                className="absolute w-40 lg:w-52 left-56 -top-20 select-none hidden sm:block lg:hidden xl:block "
                alt="png-for-style"
              />
              <Image
                height={100}
                width={70}
                priority
                src="/line.png"
                alt="png-for-style"
                className="absolute -left-6 -bottom-6 select-none h-40"
              />
              <Phone className="w-64" imgSrc="/testimonials/10.jpeg" />
            </div>
          </div>
        </MaxWidthComponent>
      </section>
      <section className="bg-slate-100 py-24">
        <MaxWidthComponent className="flex flex-col items-center gap-16 sm:gap-32">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
            <h2
              className="order-1 text-5xl sm:text-6xl text-gray-900  tracking-tight text-balance 
            !leading-tight font-bold text-center mt-2"
            >
              What our{" "}
              <span className="relative">
                customers{" "}
                <Icons.underline className="hidden sm:block  pointer-events-none absolute inset-x-0 -bottom-6 text-green-500" />
              </span>{" "}
              say
            </h2>
            <Image
              height={200}
              width={200}
              priority
              src="/snake-2.png"
              className="w-24 order:0 lg:order-2"
              alt=""
            />
          </div>
          <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 max-w-2xl lg:max-w-none lg:mx-0 gap-y-16">
            {/* customers review 1 */}
            <div className="flex flex-auto flex-col gap-4 lg:pr-8 xl:pr-20">
              <div className="gap-0.5 flex mb-2">
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
              </div>
              <div className="text-lg leading-8">
                <p>
                  "I was honestly blown away by the quality of my custom
                  AceCase. The colors are incredibly vibrant, and the print
                  feels like{" "}
                  <span className="bg-slate-800 text-white p-0.5">
                    {" "}
                    it will last a long time without fading.
                  </span>{" "}
                  Even better, the case is slim but still offers enough
                  protection—I’ve already dropped my phone once and it came out
                  unscathed. Really glad I chose AceCases over some generic
                  marketplace option."
                </p>
              </div>
              <div className="flex gap-4 mt-2">
                <Image
                  priority
                  height={457}
                  width={224}
                  src="/users/user-1.png"
                  alt="reviwer-image"
                  className="rounded-full h-12 w-12 object-cover"
                />

                <div className="flex flex-col">
                  <p className="font-semibold">Theo</p>
                  <div className="flex gap-1.5 items-center text-zinc-600">
                    <Check className="h-4 w-4 stroke-[3px] text-green-600" />
                    <p className="text-sm">Verified Purchase</p>
                  </div>
                </div>
              </div>
            </div>
            {/* customer review 2 */}
            <div className="flex flex-auto flex-col gap-4 lg:pr-8 xl:pr-20">
              <div className="gap-0.5 flex mb-2">
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
                <Star className="h-5 w-5 fill-green-600 text-green-600" />
              </div>
              <div className="text-lg leading-8">
                <p>
                  "I used AceCases’ design tool to upload my own artwork, and I
                  was a bit nervous about how it would look on the actual case.
                  But it turned out amazing,{" "}
                  <span className="bg-slate-800 text-white p-0.5">
                    {" "}
                    exactly like the digital preview.{" "}
                  </span>
                  The case is lightweight, yet feels durable enough to handle
                  daily use. It’s such a joy to carry around something that’s
                  uniquely mine.""
                </p>
              </div>
              <div className="flex gap-4 mt-2">
                <Image
                  height={457}
                  width={224}
                  priority
                  src="/users/user-2.png"
                  alt="reviwer-image"
                  className="rounded-full h-12 w-12 object-cover"
                />

                <div className="flex flex-col">
                  <p className="font-semibold">Savyata</p>
                  <div className="flex gap-1.5 items-center text-zinc-600">
                    <Check className="h-4 w-4 stroke-[3px] text-green-600" />
                    <p className="text-sm">Verified Purchase</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MaxWidthComponent>
        <div className="pt-16">
          <Reviews />
        </div>
      </section>
      <section>
        <MaxWidthComponent className="py-24">
          <div className="mb-12 px-6 lg:px-8">
            <div className="mx-auto max-w-2xl sm:text-center">
              <h2
                className="order-1 text-5xl sm:text-6xl text-gray-900  tracking-tight text-balance 
            !leading-tight font-bold text-center mt-2"
              >
                Upload your designs and get{" "}
                <span className="relative bg-green-600 text-white px-1">
                  Your own case{" "}
                </span>
              </h2>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="relative flex flex-col items-center md:grid grid-cols-2 gap-40">
              <Image
                height={126 * 3}
                width={31 * 3}
                src="/arrow.png"
                alt="arrow-png-decoration"
                className="absolute top-[25rem] md:top-1/2 -translate-y-1/2 z-10 left-1/2 -translate-x-1/2
                rotate-90 md:rotate-0"
              />
              <div
                className="relative h-80 md:h-full w-full md:justify-self-end max-w-sm rounded-xl bg-gray-900/5
              ring-inset ring-gray-900/10 lg:rounded-2xl"
              >
                <Image
                  priority
                  height={457}
                  width={224}
                  src="/testimonials/14.jpeg"
                  alt="before-image"
                  className="rounded-md object-cover bg-white shadow-2xl ring-1 ring-gray-900/10 h-full w-full"
                />
              </div>
              <Phone className="w-60" imgSrc="/testimonials/14.jpeg" />
            </div>
          </div>
          <ul className="mx-auto mt-12 max-w-prose sm:text-lg space-y-2 w-fit">
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              High-quality material options
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              Scratch and fingerprint resistant
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              Wireless charging compatible
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />1 year
              print warranty
            </li>
            <div className="flex justify-center">
              <Link href="/configure/upload" className="mx-auto mt-8">
                <Button>
                  Create case now <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          </ul>
        </MaxWidthComponent>
      </section>
    </div>
  );
}

import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { HTMLAttributes } from "react";
interface PhoneProps extends HTMLAttributes<HTMLDivElement> {
  imgSrc: string;
  dark?: boolean;
} // now we have all the attributes a div element will have
function Phone({ imgSrc, className, dark = false, ...props }: PhoneProps) {
  // can pass bg-colors in className
  return (
    <div
      className={cn(
        "relative pointer-events-none z-50 overflow-hidden rounded-[2rem]",
        className
      )} // hides if the image size is larger than the div
      {...props}
    >
      <Image
        height={1831}
        width={896}
        src={
          dark
            ? "/phone-template-dark-edges.png"
            : "/phone-template-white-edges.png"
        }
        className="pointer-events-none z-50 select-none "
        alt="phone-image"
      />
      <div className="absolute -z-10 inset-0">
        {" "}
        <Image
          height={457}
          width={224}
          src={imgSrc}
          alt="phone-overlaying-image"
          className="object-cover h-full w-full"
        />
      </div>
    </div>
  );
}

export default Phone;

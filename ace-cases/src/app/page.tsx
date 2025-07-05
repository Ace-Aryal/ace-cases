import MaxWidthComponent from "@/components/containers/max-width-container";
import Image from "next/image";

export default function Home() {
  return (
    <MaxWidthComponent
      className="pt-10 pb-24 lg:grid lg:grid-cols-3 sm:pb-32 lg:space-x-0
       xl:space-x-8 lg:pt-24 xl:pt-32 lg:pb-52"
    >
      <div></div>
    </MaxWidthComponent>
  );
}

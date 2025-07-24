import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import OrderReceivedEmail from "@/components/organisms/order-recieved-email";
import { Order } from "@/generated/prisma";
import { revalidatePath } from "next/cache";
type EsewaResponse = {
  transaction_code: string;
  status: string;
  total_amount: string;
  transaction_uuid: string;
  product_code: string;
  signed_field_names: string;
  signature: string;
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ data: string }>;
}) {
  const { data: rawData } = await searchParams;
  const resend = new Resend(process.env.RESEND_API_KEY);
  let decoded: EsewaResponse | null = null;
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (rawData) {
    try {
      const jsonString = atob(rawData); // decode base64
      decoded = JSON.parse(jsonString);
    } catch (err) {
      console.error("Invalid base64 or JSON", err);
    }
  }
  if (!rawData || !decoded?.transaction_uuid || !user?.email) {
    return (
      <div className="min-h-screen max-w-6xl flex flex-col items-center justify-center  text-green-700 px-4">
        <p>No data found....</p>
      </div>
    );
  }
  const { transaction_uuid: orderId, transaction_code } = decoded;

  try {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });
    if (!order?.isPaid) {
      const response = await prisma.order.update({
        where: {
          id: orderId,
        },
        data: {
          paymentid: transaction_code,
          isPaid: true,
        },
        include: {
          shippingAddress: true,
        },
      });

      await resend.emails.send({
        from: "AceCases <onboarding@resend.dev>",
        to: user.email,
        subject: "Thanks for your order!",
        react: OrderReceivedEmail({
          orderId,
          shippingAddress: response.shippingAddress,
          email: user.email,
          orderedAt: response.createdAt.toLocaleString(),
        }),
      });
      if (!response.id) {
        throw new Error("Order creation failed");
      }
    }
  } catch (error) {
    return (
      <div className="min-h-screen  flex flex-col items-center justify-center  text-green-700 px-4">
        <p>Order creation failed please contact our team ASAP</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center  text-green-700 px-4">
      <div className="flex flex-col   items-center gap-4 max-w-md text-center">
        <CheckCircle className="h-16 w-16 text-green-600" />
        <h1 className="text-3xl font-bold">Order Placed Successfully!</h1>
        <p className="text-lg">
          Thank you for your purchase. Your order has been placed and is being
          processed.
        </p>

        <div className="flex gap-4 mt-6 flex-wrap justify-center ">
          <Link href="/configure/upload">
            <Button className="bg-green-600 hover:bg-green-700 text-white cursor-pointer">
              Design More
            </Button>
          </Link>

          <Link href="/orders">
            <Button
              variant="outline"
              className="border-green-600 text-green-700 hover:bg-green-100 cursor-pointer"
            >
              See Your Orders
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

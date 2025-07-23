import type { Metadata } from "next";
import { Geist, Geist_Mono, Recursive } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/organisms/navbar";
import Footer from "@/components/organisms/footer";
import { Toaster } from "sonner";
import Providers from "@/components/templates/providers";
import OrderReceivedEmail from "@/components/organisms/order-recieved-email";
import { constructMetadata } from "@/lib/utils";
import { ErrorBoundary } from "@/components/templates/error-boundary";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = constructMetadata({});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        <Providers>
          <Toaster position="top-center" richColors /> <Navbar />
          <main className="flex flex-col min-h-[calc(100vh-3.5rem-1px-5rem)]">
            <div className="flex-1 flex flex-col h-full"> {children}</div>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

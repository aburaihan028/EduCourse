import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "EduConnect - World's Best Learning Platform",
  description: "Explore || Learn || Build || Share",
};

export default async function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${cn(inter.variable, poppins.variable)}`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster
          toastOptions={{
            classNames: {
              toast: "cn-toast",
              success: "!bg-green-100 !text-green-800 !border-green-300",
              error: "!bg-red-100 !text-red-800 !border-red-300",
              warning: "!bg-yellow-100 !text-yellow-800 !border-yellow-300",
              info: "!bg-blue-100 !text-blue-800 !border-blue-300",
            },
          }}
        />
      </body>
    </html>
  );
}

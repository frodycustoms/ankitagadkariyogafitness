import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Ankita Fitness | Yoga & mindful movement",
  description: "Online Power Yoga, Prenatal Yoga and Therapeutic Yoga with Ankita in Mumbai."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
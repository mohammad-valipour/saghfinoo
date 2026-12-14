import type {Metadata} from "next";
import {Vazirmatn} from "next/font/google";
import "./globals.css";

const vazirmtn = Vazirmatn({
    subsets: ["arabic"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
    title: "سقفینو",
    description: "وب سایت املاک",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="fa" dir="rtl" className={`${vazirmtn.variable} h-full antialiased`}>
        <body className="min-h-full flex flex-col">
        {children}
        </body>
        </html>
    );
}

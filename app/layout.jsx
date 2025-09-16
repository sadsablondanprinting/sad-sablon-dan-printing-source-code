import { Geist, Geist_Mono } from "next/font/google";

import "./style.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata = {
  title: "SAD Sablon dan Printing",
  description: "Sablon dan Printing"
};

const RootLayout = ({ children }) => (
  <html lang="id">
    <body
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning={true}
    >
      {children}
    </body>
  </html>
);

export default RootLayout;

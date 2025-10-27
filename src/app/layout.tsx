
import "./globals.css";

import Header from "@/app/components/header"
import Footer from "@/app/components/footer"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Jingheng's Own</title>
      </head>
      <body
      >
        <Header></Header>
        <main className="font-sans grid grid-rows-[20px_1fr_20px] min-h-[90vh] overflow-auto">{children}</main>
        <Footer></Footer>
      </body>
    </html>
  );
}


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
      <body
      >
        <Header></Header>
        <main className="font-sans grid grid-rows-[20px_1fr_20px] min-h-[90vh] sm:p-15">{children}</main>
        <Footer></Footer>
      </body>
    </html>
  );
}

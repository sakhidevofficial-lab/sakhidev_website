import { Providers } from "./providers";
import Navbar from "@/components/shared/Navbar";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="light"><body className="antialiased bg-white text-slate-900" style={{ backgroundColor: 'white' }}>
        <Providers>
          <Navbar />
          <main>{children}</main>
        </Providers>
      </body></html>
  );
}
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "psihologija Ruma",
  description: "Stručni saveti i članci za mentalni balans",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sr">
      

      <body className="flex flex-col min-h-screen">  
        <header className="bg-white shadow-md py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
       
        <nav>
          <ul className="flex gap-6 font-sans">
            <li>
              <a href="/oMeni" className="hover:text-blue-600" >O meni</a>
            </li>
            <li>
              <a href="/blogovi" className="hover:text-blue-600">Blog</a>
            </li>
            <li>
              <a href="/usluge" className="hover:text-blue-600">Usluge</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-600">Kontakt</a>
            </li>
          </ul>
        </nav>
      </div>

        </header>
        
        <main className="flex-1 max-w-6xl mx-auto px-6 py-8">
             {children}
        </main>
<footer className="bg-white shadow-inner h-20">
  <div className="max-w-7xl mx-auto px-6 h-full flex flex-col md:flex-row justify-center md:justify-between items-center text-gray-600 text-sm gap-2">
    {/* Društvene mreže */}
    <div className="flex gap-4 mb-2 md:mb-0">
      <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Facebook</a>
      <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">Instagram</a>
      <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">YouTube</a>
    </div>

    {/* Copyright */}
    <p>© 2025 Psihologija Ruma. Sva prava zadržana.</p>
  </div>
</footer>


      </body>
    </html>
  );
}

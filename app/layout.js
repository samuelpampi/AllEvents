import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.css';
import Link from "next/link";
import LinkClient from "./component/LinkClient";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ElecScoot",
  description: "Barra de navegacion",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>

      {/*BARRA NAVEGACION*/}
      <nav
          className="navbar fixed-top navbar-expand-lg bg-body-secondary"
          data-bs-theme=""
          style={{ height: "80px" }}
        >
          <div className="container-fluid">
            <Link className="navbar-brand d-flex  align-items-center" href="/">
              <img
                src="./img/logo.png"
                alt="Logo"
                height={35}
                className="d-inline-block align-text-top"
              />
            </Link>            
            
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <LinkClient route="/" texto="Inicio" />
                </li>
                <li className="nav-item">
                  <LinkClient route="/events" texto="Eventos" />
                </li>
                <li className="nav-item">
                  <LinkClient route="/places" texto="Lugares" />                  
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}


import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import {Outfit} from 'next/font/google'
import Provider from "./provider";


export const metadata = {
  title: "AI Room Redesign - Transform Your Space with AI",
  description: "Upload a photo of your room and watch as AI instantly reimagines it with stunning new designs. Professional results in seconds.",
};

const outfit=Outfit({subsets:['latin']})

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={outfit.className}
      >
        <Provider>
          {children}
        </Provider>
        
      </body>
    </html>
    </ClerkProvider>
  );
}

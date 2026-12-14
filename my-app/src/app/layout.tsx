import "./globals.css"
import localFont from "next/font/local"

const spaceGrotesk = localFont({
  src: "../fonts/SpaceGrotesk.ttf",
  weight: "300 700",
  variable: "--font-space-grotesk",
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}

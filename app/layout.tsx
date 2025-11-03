import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ProjectProvider } from "@/lib/project-context"
import { VoiceAssistant } from "@/components/voice-assistant"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={geistSans.className}>
        <ProjectProvider>
          {children}
          <VoiceAssistant />
        </ProjectProvider>
        <Analytics />
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter, Syncopate } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const syncopate = Syncopate({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-syncopate' })

export const metadata: Metadata = {
    title: 'Cyberpunk System',
    description: 'Welcome to the system...',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${syncopate.variable}`}>
            <body className="antialiased bg-black text-white font-inter">
                {children}
            </body>
        </html>
    )
}

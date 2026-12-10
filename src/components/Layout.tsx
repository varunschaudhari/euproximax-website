import { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import ChatWindow from './chatbot/ChatWindow'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isChatPage = location.pathname === '/chat'

  return (
    // Respect the visitor's "reduce motion" setting for every animation on the site.
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-large"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <Footer />
        {!isChatPage && <ChatWindow />}
      </div>
    </MotionConfig>
  )
}

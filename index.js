import Head from 'next/head'
import Link from 'next/link'
import Carys from '../components/Carys'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Head>
        <title>HelpHub 24/7</title>
      </Head>

      <header className="flex justify-between items-center p-6 shadow-md">
        <img src="/logo.png" alt="HelpHub247 Logo" className="h-12"/>
        <nav>
          <Link href="/terms" className="mr-4">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </header>

      <main className="flex flex-col items-center text-center mt-16 px-6">
        <h1 className="text-4xl font-bold mb-4">Your 24/7 AI Helpline</h1>
        <p className="text-lg mb-6 max-w-xl">
          Get instant support, anytime, anywhere. Subscribe today for just <b>£9.99/month</b>.
        </p>

        <form action="/api/checkout" method="POST">
          <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700">
            Subscribe Now
          </button>
        </form>
      </main>

      <Carys />
    </div>
  )
}
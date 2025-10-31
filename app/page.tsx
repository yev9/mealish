import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MealsSection from '@/components/MealsSection'
import EmailSignup from '@/components/EmailSignup'
import InstagramFeed from '@/components/InstagramFeed'
import Footer from '@/components/Footer'
import InfoBanner from '@/components/InfoBanner'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <InfoBanner />
      <Hero />
      <MealsSection />
      <EmailSignup />
      <InstagramFeed />
      <Footer />
    </main>
  )
}

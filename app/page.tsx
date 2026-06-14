import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import ProfilePreview from '@/components/landing/ProfilePreview';
import Industries from '@/components/landing/Industries';
import SocialProof from '@/components/landing/SocialProof';
import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <HowItWorks />
      <ProfilePreview />
      <Industries />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </main>
  )
}

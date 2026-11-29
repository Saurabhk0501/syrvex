import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Process from '@/components/Process'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import About from "@/components/About";
import Technologies from "@/components/Technologies";
import Industries from "@/components/Industries";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
<Services />
<About />
<Technologies />
<Industries />
<Portfolio />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

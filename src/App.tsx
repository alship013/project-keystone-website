import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { HowToJoin } from "@/components/HowToJoin"
import { WhoCanJoin } from "@/components/WhoCanJoin"
import { Schedule } from "@/components/Schedule"
import { FAQ } from "@/components/FAQ"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="features">
          <Features />
        </section>
        <section id="how-to-join">
          <HowToJoin />
        </section>
        <section id="schedule">
          <Schedule />
        </section>
        <section id="who-can-join">
          <WhoCanJoin />
        </section>
        <section id="faq">
          <FAQ />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
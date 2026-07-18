import { Navbar } from '@/components/navbar'
import { LoadingScreen } from '@/components/loading-screen'
import { ScrollToTop } from '@/components/scroll-to-top'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { Services } from '@/components/sections/services'
import { Experience } from '@/components/sections/experience'
import { Certifications } from '@/components/sections/certifications'
import { Blog } from '@/components/sections/blog'
import { Contact } from '@/components/sections/contact'

export default function Page() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Certifications />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

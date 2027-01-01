import BrandsSection from './components/BrandsSection/BrandsSection.jsx'
import ClosingSection from './components/ClosingSection/ClosingSection.jsx'
import FeatureSection from './components/FeatureSection/FeatureSection.jsx'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import Opening from './components/Opening/Opening.jsx'
import ProcessSection from './components/ProcessSection/ProcessSection.jsx'
import ProjectsSection from './components/ProjectsSection/ProjectsSection.jsx'
import ReviewsSection from './components/ReviewsSection/ReviewsSection.jsx'
import ServicesSection from './components/ServicesSection/ServicesSection.jsx'
import ShowcaseSection from './components/ShowcaseSection/ShowcaseSection.jsx'
import SpeedSection from './components/SpeedSection/SpeedSection.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Opening />
        <div id="features">
          <FeatureSection />
        </div>
        <div id="speed">
          <SpeedSection />
        </div>
        <div id="brands">
          <BrandsSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        {/* <div id="work">
          <ProjectsSection />
        </div> */}
        <div id="our-work">
          <ShowcaseSection />
        </div>
        <div id="cro-process">
          <ProcessSection />
        </div>
        <div id="reviews">
          <ReviewsSection />
        </div>
        <div id="contact">
          <ClosingSection>
            <Footer />
          </ClosingSection>
        </div>
      </main>
    </>
  )
}

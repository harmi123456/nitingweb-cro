import BrandsSection from './components/BrandsSection/BrandsSection.jsx'
import FeatureSection from './components/FeatureSection/FeatureSection.jsx'
import Header from './components/Header/Header.jsx'
import ProcessSection from './components/ProcessSection/ProcessSection.jsx'
import ProjectsSection from './components/ProjectsSection/ProjectsSection.jsx'
import ReviewsSection from './components/ReviewsSection/ReviewsSection.jsx'
import ShowcaseSection from './components/ShowcaseSection/ShowcaseSection.jsx'
import SpeedSection from './components/SpeedSection/SpeedSection.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div id="features">
          <FeatureSection />
        </div>
        <div id="speed">
          <SpeedSection />
        </div>
        <div id="brands">
          <BrandsSection />
        </div>
        <div id="work">
          <ProjectsSection />
        </div>
        <div id="our-work">
          <ShowcaseSection />
        </div>
        <div id="cro-process">
          <ProcessSection />
        </div>
        <div id="reviews">
          <ReviewsSection />
        </div>
      </main>
    </>
  )
}

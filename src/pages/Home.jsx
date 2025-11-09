import Header from '../components/Header'
import HeroRight from '../components/HeroRight'
import Section from '../components/Section'
import Panel from '../components/Panel'
import SkillsRow from '../components/SkillsRow'
import CategoryCards from '../components/CategoryCards'
import Background3D from '../components/Background3D'
import ContactSection from '../components/ContactSection.jsx'
import { palette as C } from '../theme'
import TechStack from "../components/TechStack"
import ProjectsShowcase from "../components/ProjectsShowcase"


export default function Home() {
  return (
    <div className="min-h-screen text-white">
      <Background3D />
      <Header />
      <HeroRight image="/techwoman.png" />

      <Section id="about" title="About me">
        <Panel>
          I’m a <b>Mobile App & Software developer</b> passionate about creating intelligent, user-centered experiences that blend technology with design.
          My work focuses on crafting <b>iOS </b>and <b>Android</b> apps using <b>SwiftUI</b>, <b>Kotlin/Jetpack Compose</b>, and , <b>ReactNative</b> enhanced with AI-driven features for smarter interactions.
          With hands-on experience in React Native, Azure, and OpenAI, I bridge Mobile & Web development with <b>Cloud</b> and <b>AI</b> technologies.
          My background in <b>Data Analytics</b> and Power BI helps me design applications that not only perform beautifully but also deliver real insights.
          I love transforming ideas into apps that are intuitive, meaningful, and built to make an impact.
        </Panel>
      </Section>

      

      <Section id="skills" title="Skills">
        <Panel>
          <SkillsRow items={[
            'Swift/SwiftUI','Kotlin','Jetpack Compose','React/React Native','Javascript/TypeScript','HTML/CSS',
            'Azure','OpenAI','AI Integration', 'Cloud Computing','UI/UX Design','Python','PowerBI','SQL','Git/GitHub','Agile Working'
          ]}/>
        </Panel>
      </Section>

      <Section id="tracks" title="Choose your view" right="Projects & skills per track">
        <CategoryCards />
      </Section>

<Section id="stack" title="My Toolkit">
  <TechStack />
</Section>

<Section id="projects" title="Explore My Work">
  <ProjectsShowcase />
</Section>

      {/* New icon-based contact section */}
      <ContactSection />

      <div className="h-20" />
    </div>
  )
}

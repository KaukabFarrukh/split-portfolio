// src/pages/Mobile.jsx
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Section from '../components/Section'
import Panel from '../components/Panel'
import ContactSection from '../components/ContactSection'
import { palette as C } from '../theme'
import Background3D from '../components/Background3D'

function ProjectCard({ title, stack, description, slug, bg }) {
  return (
    <Link
      to={`/mobile/${slug}`}
      className="relative rounded-2xl overflow-hidden p-6 flex flex-col justify-between transition-transform hover:scale-[1.01] focus:outline-none"
      style={{
        // soft glass panel (same look you had)
        background: `linear-gradient(180deg, rgba(10,12,28,.88), rgba(10,12,28,.92))`,
        border: `1px solid ${C.stroke}`,
      }}
    >
      {/* Background image layer */}
      {bg && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${bg})`, zIndex: 0 }}
          aria-hidden="true"
        />
      )}

      {/* Content (sits above bg) */}
      <div className="relative z-10">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-300">{stack}</p>
        <p className="mt-3 text-sm text-gray-200 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Call to action */}
      <div className="mt-5 relative z-10">
        <span
          className="inline-block px-3 py-1 rounded-lg text-xs"
          style={{ background: 'rgba(255,255,255,.08)', border: `1px solid ${C.stroke}` }}
        >
          View details →
        </span>
      </div>
    </Link>
  )
}

export default function Mobile() {
  const projects = [
    {
      slug: 'weather-ai',
      title: 'Weather AI',
      stack: 'Android • Kotlin • Jetpack Compose',
      description:
        'An intelligent weather companion that combines live forecasts with AI chat. Users can ask natural questions (e.g., “Do I need an umbrella?”), get clothing tips, and listen to spoken weather via Text-to-Speech. Built with Compose UI, GPS integration, and OpenWeather + OpenAI for a smooth experience.',
      bg: '/assets/mobile/weatherIcon-copy.png', 
      bgPos: '80% 20%',
    },
    {
      slug: 'care-support',
      title: 'Care Support',
      stack: 'iOS • Swift • Accessibility',
      description:
        'A Swift-based iOS app to help users—especially elderly—monitor and manage health. Secure Firebase Authentication, a diary for vitals (blood pressure, heart rate, blood sugar), a dedicated screen to record/visualize readings over time, and a reference library with trusted wellness resources.',
      bg: '/assets/mobile/backgroundimage-IOS.png', // ensure file name has NO space
      bgPos: '80% 20%',
    },
    {
      slug: 'tax-shield',
      title: 'Tax Shield',
      stack: 'React Native •  AI Tax Assistant • OCR ',
      description:
        'A React Native app that enables users to log and categorize expenses, scan receipts via Tesseract.js OCR, and sync data securely through a Node/Express backend. Offline-first storage (SQLite/WatermelonDB) keeps entries available anytime, while charts visualize tax forecasts and spending trends. Integrated OpenAI API provides real-time deduction tips and tax insights',
      bg: '/assets/mobile/Defense-bg.png', // replace with your actual image in public/assets/mobile
    },
  ]

  return (
    <div className="min-h-screen text-white">
      {/* Background */}
      <Background3D />

      {/* Header with Back Button */}
      <Header showBack backTo="/" />

      {/* Mobile Projects */}
      <Section id="mobile-projects" title="Mobile Projects" right="iOS • Android • React Native">
        <Panel>
          <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
            {projects.map((p) => (
              <ProjectCard key={p.slug} {...p} />
            ))}
          </div>
        </Panel>
      </Section>

      {/* Contact */}
      <ContactSection />
      <div className="h-20" />
    </div>
  )
}

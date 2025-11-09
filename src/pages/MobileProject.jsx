// src/pages/MobileProject.jsx
import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Section from '../components/Section'
import Panel from '../components/Panel'
import { palette as C } from '../theme'
import { mobileProjects } from '../data/mobileProjects'
import Background3D from '../components/Background3D'

function Chip({ children }) {
  return (
    <span
      className="px-3 py-1 rounded-lg text-xs mr-2 mb-2 inline-block"
      style={{ background: 'rgba(255,255,255,.08)', border: `1px solid ${C.stroke}` }}
    >
      {children}
    </span>
  )
}

export default function MobileProject() {
  const { slug } = useParams()
  const nav = useNavigate()

  const project = useMemo(
    () => mobileProjects.find(p => p.slug === slug),
    [slug]
  )

  if (!project) {
    nav('/mobile', { replace: true })
    return null
  }

  return (
    <div className="min-h-screen text-white">
      <Background3D />
      <Header showBack backTo="/mobile" />

      <Section id="hero" title={project.title} right={project.stackLine}>
        <Panel>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <p className="text-gray-300">{project.summary}</p>

              <div className="mt-5 flex flex-wrap">
                <Chip>{project.platform}</Chip>
                {project.tech.slice(0, 4).map(t => <Chip key={t}>{t}</Chip>)}
              </div>

              <div className="mt-6 flex gap-3 flex-wrap items-center">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl text-sm"
                    style={{
                      background: `linear-gradient(135deg, ${C.accentCyan}33, ${C.accentMagenta}33)`,
                      border: `1px solid ${C.stroke}`
                    }}
                  >
                    View repository
                  </a>
                )}

                {/* Apple App Store badge (for iOS projects) */}
                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl"
                    style={{ display: 'inline-block' }}
                  >
                    <img
                      src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                      alt="Download on the App Store"
                      style={{ width: '160px', height: 'auto', marginTop: '10px' }}
                    />
                  </a>
                )}

                {/* Google Play badge (for Android projects) */}
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl"
                    style={{ display: 'inline-block' }}
                    aria-label="Get it on Google Play"
                  >
                    <img
                      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                      alt="Get it on Google Play"
                      style={{ height: '60px', width: 'auto', marginTop: '10px' }}
                    />
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl text-sm"
                    style={{ background: C.chip, border: `1px solid ${C.stroke}` }}
                  >
                    Try the app
                  </a>
                )}
              </div>
            </div>

            {/* Screenshot hero (first image) */}
            {project.screenshots?.[0] && (
              <div className="w-full md:w-1/2">
                <img
                  src={project.screenshots[0]}
                  alt={`${project.title} screenshot`}
                  className="w-full rounded-xl"
                  style={{ border: `1px solid ${C.stroke}` }}
                />
              </div>
            )}
          </div>
        </Panel>
      </Section>

      <Section id="details" title="What I built">
        <Panel>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h4 className="font-semibold mb-2">Problem</h4>
              <p className="text-gray-300 mb-5">{project.problem}</p>

              <h4 className="font-semibold mb-2">Solution</h4>
              <p className="text-gray-300 mb-5">{project.solution}</p>

              <h4 className="font-semibold mb-2">Highlights</h4>
              <ul className="list-disc pl-5 text-gray-300 space-y-1">
                {project.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Role</h4>
              <p className="text-gray-300 mb-5">{project.role}</p>

              <h4 className="font-semibold mb-2">Tech</h4>
              <div className="flex flex-wrap mb-4">
                {project.tech.map(t => <Chip key={t}>{t}</Chip>)}
              </div>

              {project.tools?.length > 0 && (
                <>
                  <h4 className="font-semibold mb-2">Tools</h4>
                  <div className="flex flex-wrap">
                    {project.tools.map(t => <Chip key={t}>{t}</Chip>)}
                  </div>
                </>
              )}
            </div>
          </div>
        </Panel>
      </Section>

      {project.screenshots?.length > 1 && (
        <Section id="screens" title="Screenshots">
          <Panel>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.screenshots.slice(1).map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.title} screen ${i + 2}`}
                  className="rounded-xl"
                  style={{ border: `1px solid ${C.stroke}` }}
                />
              ))}
            </div>
          </Panel>
        </Section>
      )}

      <div className="h-20" />
    </div>
  )
}

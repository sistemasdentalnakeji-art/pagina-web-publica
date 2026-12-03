// ─────────────────────────────────────────────────────────────────────────────
// EQUIPO de /nosotros/: áreas con una tarjeta por integrante.
//
// • Tarjeta que voltea al hacer clic o tocarla (inspirada en "Flip Card" de 21st.dev, código propio sin Motion):
//   al frente la foto (fondo transparente), la profesión y el nombre; atrás el orbe de marca del footer.
// • Textos y fotos → src/data/about.ts. Estilos → src/styles/pages/about.css.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { SITE } from '@/config/site'
import { useLang } from '@/app/lang'
import { ABOUT_A11Y, TEAM, type Member } from '@/data/about'
import { BrandOrb } from '@/components/ui/BrandOrb'
import { Icon } from '@/components/ui/Icon'
import { SoftBlurIn } from '@/pages/about/SoftBlurIn'

interface MemberCardProps {
  member: Member
  flipped: boolean
  onToggle: () => void
}

function MemberCard({ member, flipped, onToggle }: MemberCardProps) {
  return (
    <li className="member" data-flipped={flipped || undefined}>
      <button
        type="button"
        className="member__flip"
        aria-label={ABOUT_A11Y[useLang()].flip(member.name, member.specialty)}
        aria-pressed={flipped}
        onClick={onToggle}
      >
        <span className="member__face member__face--front">
          <span className="member__photo">
            {member.photo ? (
              <img src={member.photo} alt="" width={480} height={600} loading="lazy" decoding="async" />
            ) : (
              <Icon name="user" size={48} />
            )}
          </span>
          <span className="member__text">
            <span className="member__name">
              {member.title && <span className="member__title">{member.title} </span>}
              {member.name}
            </span>
            {member.specialty && <span className="member__specialty">{member.specialty}</span>}
          </span>
        </span>
        <span className="member__face member__face--back" aria-hidden="true">
          <BrandOrb />
          <span className="member__brand">{SITE.name}</span>
        </span>
      </button>
    </li>
  )
}

export function TeamSection() {
  const team = TEAM[useLang()]
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set())

  function toggle(key: string) {
    setFlipped((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <section className="about-section" aria-labelledby="equipo-titulo">
      <h2 id="equipo-titulo" className="section-title">
        <SoftBlurIn>{team.title}</SoftBlurIn>
      </h2>
      <p className="section-text about-lead">{team.lead}</p>
      <div className="team-areas">
        {team.areas.map((area) => (
          <section key={area.id} className="team-area" aria-labelledby={`equipo-${area.id}`}>
            <header className="team-area__head">
              <span className="team-area__icon siri">
                <Icon name={area.icon} size={22} />
              </span>
              <div>
                <h3 id={`equipo-${area.id}`} className="team-area__title">
                  {area.title}
                </h3>
              </div>
            </header>
            <ul className={area.members.length === 4 ? 'team-grid team-grid--pairs' : 'team-grid'}>
              {area.members.map((member) => {
                const key = `${area.id}-${member.name}`
                return (
                  <MemberCard
                    key={key}
                    member={member}
                    flipped={flipped.has(key)}
                    onToggle={() => toggle(key)}
                  />
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

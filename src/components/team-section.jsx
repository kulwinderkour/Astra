import { motion, useReducedMotion } from 'framer-motion';
import { ShinyText } from './ui/shiny-text';
/**
 * ASTRA Drobotics directors displayed in the leadership cards.
 */
export const TEAM_MEMBERS = [
    {
        id: 'siddharth-kushwaha',
        name: 'Siddharth Kushwaha',
        role: 'Director & CEO',
        image: '/assets/images/sidharth.jpeg',
    },
    {
        id: 'anirban-sarkar',
        name: 'Anirban Sarkar',
        role: 'Director & COO',
        image: '/assets/images/anirban.jpeg',
    },
    {
        id: 'sarthak-gaira',
        name: 'Sarthak Gaira',
        role: 'Director & CTO',
        image: '/assets/images/sarthak.jpeg',
    },
];
export function TeamSection() {
    const reducedMotion = useReducedMotion();
    return (<section className="team-section" id="team" aria-labelledby="team-title">
      <div className="container team-container">
        <header className="team-header">
          <div className="team-meta-row">
            <span className="eyebrow">
              <ShinyText color="#E8731A" shineColor="#FFCCA0" speed={2.5}>
                Company Directors
              </ShinyText>
            </span>
            <span className="team-code" aria-hidden="true">
              SEC. 06 // SOVEREIGN TALENT
            </span>
          </div>

          <div className="team-heading-row">
            <h2 className="section-title team-title" id="team-title">
              <ShinyText color="#b5b5b5" shineColor="#ffffff" speed={2.5}>
                MEET OUR
              </ShinyText>{' '}
              <em>
                <ShinyText color="#E8731A" shineColor="#FFCCA0" speed={2.5}>
                  TEAM.
                </ShinyText>
              </em>
            </h2>
            <p className="team-subtitle">
              The directors leading ASTRA Drobotics.
            </p>
          </div>
        </header>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member, idx) => (<motion.article key={member.id} className="team-card" initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
            }} data-testid={`card-team-${member.id}`}>
              <span className="team-corner team-corner-tl" aria-hidden="true"/>
              <span className="team-corner team-corner-br" aria-hidden="true"/>

              <div className="team-media-wrap">
                <img src={member.image} alt={`${member.name}, ${member.role}`} loading="lazy" decoding="async" className={`team-photo team-photo-${member.id}`}/>
              </div>

              <div className="team-card-body">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </div>
            </motion.article>))}
        </div>
      </div>
    </section>);
}

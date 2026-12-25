import { Award, Shield, Landmark } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShinyText } from './ui/shiny-text';
/**
 * Verified achievements, institutional collaborations, and defence milestones
 * consolidated from existing ASTRA Drobotics project records and media assets.
 */
export const ACHIEVEMENTS_DATA = [
    {
        id: 'punjab-startup-conclave',
        index: '01',
        category: 'STATE RECOGNITION',
        dateOrTag: '2026 // PUNJAB STARTUP CONCLAVE',
        title: 'Appreciation by the Chief Minister of Punjab',
        organization: 'Government of Punjab',
        description: 'Recognized at the 2026 Punjab Startup Conclave by the Hon’ble Chief Minister of Punjab for indigenous deep-tech innovation and engineering excellence in Made-in-India UAV systems.',
        icon: Award,
    },
    {
        id: 'indian-army-delivery',
        index: '02',
        category: 'DEFENCE DEPLOYMENT',
        dateOrTag: 'INDIAN ARMED FORCES',
        title: 'Tactical Drone Workshops & Indian Army Delivery',
        organization: 'Indian Army',
        description: 'Delivered high-performance, field-ready UAV platforms to the Indian Army and conducted specialized tactical drone workshops and operational training for defence personnel.',
        image: '/assets/images/collabs/WhatsApp Image 2026-10-14 at 12.38.44 AM.jpeg',
        imageAlt: 'Armed forces operational drone workshop and technical training session',
        icon: Shield,
    },
    {
        id: 'tdb-dst-pitch',
        index: '03',
        category: 'NATIONAL DEEP-TECH',
        dateOrTag: 'DST // 30TH FOUNDATION',
        title: 'Technology Development Board National Session',
        organization: 'Department of Science & Technology, Govt. of India',
        description: 'Presented ASTRA’s sovereign aerospace platforms and autonomous defence robotics during the Technology Development Board (TDB) 30th Foundation Deep-Tech national showcase.',
        image: '/assets/images/collabs/WhatsApp Image 2026-10-14 at 12.38.38 AM (1).jpeg',
        imageAlt: 'ASTRA presenting at the Technology Development Board 30th Foundation deep-tech session',
        icon: Landmark,
    },
];
export function Achievements() {
    const reducedMotion = useReducedMotion();
    return (<section className="achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="achievements-bg-grid" aria-hidden="true"/>
      <div className="container achievements-container">
        <header className="achievements-header">
          <div className="achievements-meta-row">
            <span className="eyebrow">
              <ShinyText color="#E8731A" shineColor="#FFCCA0" speed={2.5}>
                Milestones &amp; Recognition
              </ShinyText>
            </span>
            <span className="achievements-code" aria-hidden="true">
              SEC. 05 // VERIFIED RECORD
            </span>
          </div>

          <div className="achievements-heading-row">
            <h2 className="section-title achievements-title" id="achievements-title">
              <ShinyText color="#b5b5b5" shineColor="#ffffff" speed={2.5}>
                OUR
              </ShinyText>{' '}
              <em>
                <ShinyText color="#E8731A" shineColor="#FFCCA0" speed={2.5}>
                  ACHIEVEMENTS.
                </ShinyText>
              </em>
            </h2>
            <p className="achievements-subtitle">
              Recognition, milestones, and accomplishments that define our journey.
            </p>
          </div>
        </header>

        <div className="achievements-grid">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const Icon = item.icon;
            return (<motion.article key={item.id} className={`achievement-card ${item.image ? 'has-media' : 'is-editorial'}`} initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : (idx % 3) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                }} data-testid={`card-achievement-${item.id}`}>
                <span className="ach-corner ach-corner-tl" aria-hidden="true"/>
                <span className="ach-corner ach-corner-br" aria-hidden="true"/>

                {item.image ? (<div className="achievement-media">
                    <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="achievement-img"/>
                    <div className="achievement-media-scrim" aria-hidden="true"/>
                    <span className="achievement-badge">{item.dateOrTag}</span>
                  </div>) : (<div className="achievement-editorial-banner" aria-hidden="true">
                    <div className="achievement-editorial-emblem">
                      <Icon className="achievement-banner-icon"/>
                    </div>
                    <span className="achievement-badge">{item.dateOrTag}</span>
                  </div>)}

                <div className="achievement-body">
                  <div className="achievement-top-meta">
                    <span className="achievement-index" aria-hidden="true">
                      {item.index}
                    </span>
                    <span className="achievement-sep" aria-hidden="true">
                      /
                    </span>
                    <span className="achievement-category">{item.category}</span>
                  </div>

                  <h3 className="achievement-card-title">{item.title}</h3>
                  <p className="achievement-org">{item.organization}</p>
                  <p className="achievement-desc">{item.description}</p>
                </div>
              </motion.article>);
        })}
        </div>
      </div>
    </section>);
}

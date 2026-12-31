import Image from "next/image";
import { profile, stats, featured, projects, experience, skills } from "@/lib/data";

export default function Home() {
  return (
    <>
      <header className="container header">
        <a href="#top" className="brand">
          <span className="logo" aria-hidden="true">{profile.initials}</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
          <a href="#contact" className="pill">Get in touch</a>
        </nav>
      </header>

      <main>
        <section id="top" className="container hero">
          <p className="status mono" style={{ margin: 0 }}>
            <span className="dot" aria-hidden="true" />
            {profile.location} · {profile.availability}
          </p>
          <h1 className="display">
            I build full stack products that ship, from{" "}
            <span className="accent">database to WhatsApp chat</span>.
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="btn-row">
            <a href="#work" className="btn btn-primary">See selected work</a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">{profile.email}</a>
            <a href={profile.github} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">GitHub</a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} className="btn btn-ghost" download>Download CV</a>
            )}
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.value} className="stat">
                <span className="stat-value display">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="container section">
          <div className="section-head">
            <div>
              <span className="eyebrow mono">01 — Selected work</span>
              <h2 className="display">Things I&apos;ve built</h2>
            </div>
            <p>My own products, contract work and client websites, from database to interface.</p>
          </div>

          <article className="featured">
            <div className="featured-main">
              <div className="tags mono">
                <span className="tag tag-accent">Featured</span>
                <span className="tag">{featured.role}</span>
              </div>
              <h3 className="display">{featured.name}</h3>
              <p>{featured.summary}</p>
              <ul>
                {featured.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="chips mono">
                {featured.stack.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <a href={featured.url} className="btn btn-outline-accent" style={{ alignSelf: "flex-start" }} target="_blank" rel="noopener noreferrer">
                Visit getzavi.store
              </a>
            </div>
            <div className="featured-side">
              <Image src={featured.image} alt="GetZavi website homepage" width={1372} height={857} sizes="(max-width: 900px) 100vw, 420px" className="shot" priority />
              <div className="chat" role="img" aria-label="Example GetZavi order conversation on WhatsApp">
                <div className="chat-head">
                  <span className="chat-avatar" aria-hidden="true">Z</span>
                  <strong>GetZavi</strong>
                  <span className="muted" style={{ fontSize: 13 }}>on WhatsApp</span>
                </div>
                {featured.chat.map((m, i) => (
                  <div key={i} className={`bubble ${m.from}`} style={{ animationDelay: `${0.3 + i * 0.6}s` }}>
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="flow mono">
                {featured.flow.map((step, i) => (
                  <span key={step} style={{ display: "contents" }}>
                    {i > 0 && <span className="accent" aria-hidden="true">→</span>}
                    <span className="node">{step}</span>
                  </span>
                ))}
              </div>
            </div>
          </article>

          <div className="grid">
            {projects.map((p) => (
              <article key={p.name} className="card">
                {p.image && (
                  <Image src={p.image} alt={`${p.name} website homepage`} width={1372} height={857} sizes="(max-width: 960px) 100vw, 560px" className="shot" />
                )}
                <span className="card-tag mono">{p.tag}</span>
                <h3 className="display">{p.name}</h3>
                <p>{p.description}</p>
                <span className="card-stack mono">{p.stack}</span>
                {p.url && (
                  <a href={p.url} className="btn btn-outline-accent" style={{ alignSelf: "flex-start" }} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>
                    Visit site
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="container section">
          <div className="split">
            <div className="split-aside">
              <span className="eyebrow mono">02 — Experience</span>
              <h2 className="display">Where I&apos;ve worked</h2>
              <p>From design and IT leadership to full stack engineering and founding a company.</p>
            </div>
            <div className="split-main">
              {experience.map((j) => (
                <div key={j.role + j.org} className="job">
                  <div>
                    <span className="job-role">{j.role}</span>
                    <span className="muted">{j.org}</span>
                  </div>
                  <span className="job-dates mono">{j.dates}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="container section">
          <div>
            <span className="eyebrow mono">03 — Stack</span>
            <h2 className="display">What I work with</h2>
          </div>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group} className="skill">
                <span className="skill-name display">{s.group}</span>
                <span className="skill-items">{s.items}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="container" style={{ paddingTop: 48 }}>
          <div className="contact">
            <span className="mono" style={{ fontSize: 14, fontWeight: 500 }}>04 — Contact</span>
            <h2 className="display">Hiring a full stack engineer? Let&apos;s talk.</h2>
            <div className="btn-row">
              <a href={`mailto:${profile.email}`} className="btn btn-dark">Email me</a>
              <a href={profile.github} className="btn btn-dark-outline" target="_blank" rel="noopener noreferrer">GitHub</a>
              {profile.linkedin && (
                <a href={profile.linkedin} className="btn btn-dark-outline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              )}
            </div>
            <span>{profile.phone} · {profile.location} · Available for remote work across time zones and hybrid work in Lagos</span>
          </div>
          <p className="footer">© {new Date().getFullYear()} {profile.name}</p>
        </section>
      </main>
    </>
  );
}

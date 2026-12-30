import { useEffect, useRef, useState } from "react";
import { profile } from "./data/profile.js";

const ArrowUpRight = () => <span aria-hidden="true">↗</span>;
const apiBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const chatApiUrl = `${apiBaseUrl}/api/chat`;

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hey! I’m ${profile.firstName}’s AI guide. Ask me about their work, skills, or background.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: "user", text }];
    const history = nextMessages.slice(1).slice(-12);
    if (history[0]?.role === "assistant") history.shift();
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(chatApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, text: messageText }) => ({ role, text: messageText })),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The assistant couldn’t reply right now.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", text: data.reply },
      ]);
    } catch (requestError) {
      setMessages((current) => current.slice(0, -1));
      setInput(text);
      setError(requestError.message || "Could not reach the assistant. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" aria-label="Ask the AI portfolio guide">
          <div className="chat-header">
            <div className="chat-avatar">J</div>
            <div>
              <strong>Ask my AI guide</strong>
              <span><i /> Here to help</span>
            </div>
            <button
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`chat-message ${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.text}
              </div>
            ))}
            {loading && (
              <div className="chat-message assistant typing" aria-label="Thinking">
                <i /><i /><i />
              </div>
            )}
          </div>
          {error && <p className="chat-error" role="alert">{error}</p>}
          <form className="chat-form" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-input">Your question</label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything..."
              maxLength={1000}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              ↑
            </button>
          </form>
          <p className="chat-footnote">AI-generated · Replies about this portfolio</p>
        </section>
      )}
      <button
        className={`chat-launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close AI chat" : "Chat with my AI guide"}
      >
        {open ? "×" : <><span className="sparkle">✳</span> Ask my AI</>}
      </button>
    </div>
  );
}

function App() {
  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${profile.name} home`}>
          <span className="wordmark-icon">J</span>
          <span>{profile.name}<small>INDEPENDENT DEVELOPER</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-availability" href={`mailto:${profile.email}`}>
          <i /> Open to work
        </a>
      </header>

      <main id="home">
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> HELLO, I’M {profile.firstName.toUpperCase()}</p>
            <h1>Building digital<br />things with <em>intention.</em></h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight /></a>
              <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight /></a>
            </div>
            <div className="hero-meta">
              <span><span className="meta-icon">✦</span> {profile.education}</span>
              <span><span className="meta-icon">✳</span> {profile.availability}</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract portrait illustration">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-window">
              <div className="window-top"><span /><span /><span /><b>STUDIO / 01</b></div>
              <div className="window-content">
                <span className="window-caption">A little bit of<br />thought, a lot of<br /><strong>making.</strong></span>
                <div className="shape-capsule" />
                <div className="shape-sphere" />
                <div className="shape-squiggle">〰</div>
              </div>
              <span className="window-index">FIG. 001 — 2025</span>
            </div>
            <div className="art-sticker">DESIGN<br />MEETS<br />DETAIL <span>✳</span></div>
            <span className="art-side-note">CURIOUS BY DEFAULT</span>
          </div>
          <a href="#work" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="page-width">
            <div className="section-heading">
              <div><p className="eyebrow">A FEW GOOD THINGS</p><h2>Selected work<span className="accent-dot">.</span></h2></div>
              <p>A small selection of projects made with good people<br className="desktop-break" /> and a healthy amount of curiosity.</p>
            </div>
            <div className="project-grid">
              {profile.projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className={`project-art ${project.color}`}>
                    <span className="project-number">{project.number} / {String(profile.projects.length).padStart(2, "0")}</span>
                    <div className="project-art-mark">{project.mark}</div>
                    <span className="project-art-caption">THOUGHTFULLY MADE</span>
                    <span className="project-art-arrow"><ArrowUpRight /></span>
                  </div>
                  <div className="project-details">
                    <div><h3>{project.title}</h3><span>{project.type}</span></div>
                    <p>{project.description}</p>
                    <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="page-width about-layout">
            <div className="about-stamp">
              <div className="stamp-ring">MADE WITH CARE · ALWAYS LEARNING · </div>
              <div className="stamp-center">P<span>✳</span></div>
              <span className="stamp-caption">A PERSON, NOT A PIXEL</span>
            </div>
            <div className="about-copy">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h2>Good work starts<br />with <em>good questions.</em></h2>
              <p>{profile.about}</p>
              <div className="stats-row">
                <div><strong>BCA</strong><span>Ranchi University</span></div>
                <div><strong>{profile.projectsCompleted}</strong><span>Projects made</span></div>
                <div><strong>∞</strong><span>Things to learn</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-pad">
          <div className="page-width skills-layout">
            <div><p className="eyebrow">MY TOOLKIT</p><h2>Curious by nature.<br /><em>Practical by design.</em></h2></div>
            <div className="skills-list">
              {["Frontend", "Backend", "Tools"].map((group) => (
                <div className="skill-group" key={group}>
                  <span>{group}</span>
                  <div>{profile.skills.filter((skill) => skill.group === group).map((skill) => <span className="skill-pill" key={skill.name}>{skill.name}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-card">
            <div className="contact-decoration">✳</div>
            <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let’s make it<br /><em>meaningful.</em></h2>
            <a className="button button-light" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight /></a>
            <div className="contact-details">
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <span>·</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <span className="contact-note">GOOD CONVERSATIONS WELCOME</span>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark footer-mark" href="#home"><span className="wordmark-icon">J</span><span>{profile.name}<small>MADE WITH INTENTION</small></span></a>
        <span>© {new Date().getFullYear()} {profile.name}. Thanks for stopping by.</span>
        <div className="footer-links">
          <a href={profile.social.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
          <a href={`mailto:${profile.email}`}>Email <ArrowUpRight /></a>
        </div>
      </footer>
      <ChatWidget />
    </>
  );
}

export default App;

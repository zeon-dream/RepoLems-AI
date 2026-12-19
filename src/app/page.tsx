const features = [
  { icon: "⌘", title: "Find your way around", text: "A clear starting point for exploring unfamiliar files and understanding where important code lives." },
  { icon: "⌁", title: "Trace relationships", text: "A planned lightweight dependency view will help reveal how modules connect without overwhelming your machine." },
  { icon: "◎", title: "Evidence over guesses", text: "The product is designed to distinguish verified facts from inferences and unknowns, with source references." },
];

export default function Home() {
  return (
    <main>
      <header className="container nav">
        <a className="brand" href="#" aria-label="RepoLens AI home">
          <span className="brand-mark">⌕</span>
          <span>RepoLens <span className="gradient-text">AI</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a className="hide-mobile" href="#features">Vision</a>
          <a className="hide-mobile" href="#workflow">How it works</a>
          <a href="https://github.com/zeon-dream/RepoLems-AI" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
      </header>

      <section className="container hero">
        <span className="pill"><span className="dot" /> Pre-alpha · In active development</span>
        <h1>Understand any codebase.<br /><span className="gradient-text">Find your next step.</span></h1>
        <p className="lead">RepoLens AI is being built to make unfamiliar codebases easier to explore — with a local-first mindset, clear source references, and honest answers when something is unknown.</p>
        <div className="actions">
          <a className="button button-primary" href="https://github.com/zeon-dream/RepoLems-AI" target="_blank" rel="noreferrer">Explore the project ↗</a>
          <a className="button button-secondary" href="#features">See the vision ↓</a>
        </div>
        <p className="notice">This is an early project landing page, not the full code-analysis workspace yet. Repository scanning, dependency mapping, Q&amp;A, and change-impact analysis are still being developed.</p>

        <div className="preview" aria-label="Illustrative preview of the planned code explorer">
          <div className="preview-inner">
            <aside className="sidebar">
              <div className="side-label">Project explorer</div>
              <div className="file active">⌄ src</div>
              <div className="file">　⌄ app</div>
              <div className="file">　　◈ page.tsx</div>
              <div className="file">　　◈ layout.tsx</div>
              <div className="file">⌄ lib</div>
              <div className="file">　◈ analyzer.ts</div>
            </aside>
            <div className="editor">
              <div className="editor-top"><span>src / app / page.tsx</span><span>Preview concept</span></div>
              <div className="code-lines">
                <div><span>01</span><i className="code-purple">export default function</i> <i className="code-cyan">Home</i>() {"{"}</div>
                <div><span>02</span>　<i className="code-purple">return</i> (</div>
                <div><span>03</span>　　&lt;<i className="code-green">CodebaseExplorer</i> /&gt;</div>
                <div><span>04</span>　);</div>
                <div><span>05</span>{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" id="features">
        <div className="section-heading">
          <h2>Built for the moment a codebase feels overwhelming.</h2>
          <p>The goal is to help developers move from “Where do I even start?” to a grounded understanding of a project — without pretending unfinished features already exist.</p>
        </div>
        <div className="grid">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <div className="feature-icon" aria-hidden="true">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="workflow">
        <div className="section-heading">
          <h2>Designed around trust.</h2>
          <p>Privacy and predictable behavior are core design goals. The eventual analyzer should inspect files only with explicit user selection and never execute code from a repository being examined.</p>
        </div>
        <div className="steps">
          <article className="step"><div className="step-number">01 / SELECT</div><h3>Choose a project</h3><p>The planned desktop app will ask you to choose the folder you want to inspect.</p></article>
          <article className="step"><div className="step-number">02 / EXPLORE</div><h3>Follow the evidence</h3><p>Browse files and discover relationships with clear paths and line-level context where available.</p></article>
          <article className="step"><div className="step-number">03 / UNDERSTAND</div><h3>Know what is certain</h3><p>Answers should separate facts, inferences, and unknowns rather than inventing confidence.</p></article>
        </div>
      </section>

      <footer className="container footer">
        <span>© 2026 RepoLens AI · Built in public, one careful step at a time.</span>
        <span>Pre-alpha — features are not yet available in this landing page.</span>
      </footer>
    </main>
  );
}

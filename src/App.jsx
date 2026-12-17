import React, { useState } from 'react';

const lessons = [
  { skill: 'Listening', icon: '◖))', level: 'Advanced', title: 'Understanding distractors in Section 3', detail: 'Learn to recognise paraphrasing, corrections and misleading options.', time: '18 min', tag: 'Strategy' },
  { skill: 'Reading', icon: '▤', level: 'Advanced', title: 'True / False / Not Given: a reliable method', detail: 'Separate what the passage states from what it suggests.', time: '22 min', tag: 'Question types' },
  { skill: 'Writing', icon: '✎', level: 'Band 7–9', title: 'Developing a precise Task 2 argument', detail: 'Build a clear position with logically developed ideas and examples.', time: '28 min', tag: 'Task 2' },
  { skill: 'Speaking', icon: '◉', level: 'Band 7–9', title: 'Extending answers naturally in Part 3', detail: 'Explain, qualify and support opinions without memorised scripts.', time: '16 min', tag: 'Part 3' },
  { skill: 'Writing', icon: '▧', level: 'Band 7–9', title: 'Academic Task 1: comparing complex data', detail: 'Select key features and make accurate comparisons.', time: '25 min', tag: 'Task 1' },
  { skill: 'Listening', icon: '◖))', level: 'Advanced', title: 'Following a lecture and anticipating answers', detail: 'Use signposting language and grammar clues to stay on track.', time: '20 min', tag: 'Section 4' }
];

const skills = [
  { name: 'Listening', icon: '◖))', desc: 'Train your focus, prediction and accuracy.', progress: 68, color: 'blue', lessons: 24 },
  { name: 'Reading', icon: '▤', desc: 'Read strategically and manage your time.', progress: 52, color: 'purple', lessons: 30 },
  { name: 'Writing', icon: '✎', desc: 'Develop clear, coherent Band 7–9 responses.', progress: 41, color: 'orange', lessons: 28 },
  { name: 'Speaking', icon: '◉', desc: 'Speak fluently with precise vocabulary.', progress: 74, color: 'green', lessons: 22 }
];

function App() {
  const [active, setActive] = useState('Overview');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { label: 'Overview', icon: '⌂', group: 'LEARN' },
    { label: 'Listening', icon: '◖))' },
    { label: 'Reading', icon: '▤' },
    { label: 'Writing', icon: '✎' },
    { label: 'Speaking', icon: '◉' },
    { label: 'Vocabulary', icon: 'Aa', group: 'TOOLS' },
    { label: 'Grammar', icon: '◇' },
    { label: 'Mock tests', icon: '◷' },
    { label: 'My progress', icon: '↗' }
  ];

  const filtered = lessons.filter(l =>
    (active === 'Overview' || active === 'Vocabulary' || active === 'Grammar' || active === 'Mock tests' || active === 'My progress' || l.skill === active) &&
    (l.title + l.detail + l.skill).toLowerCase().includes(query.toLowerCase())
  );

  const heading = active === 'Overview' ? 'Your learning overview' : active === 'My progress' ? 'Your progress' : active === 'Mock tests' ? 'Mock tests' : active === 'Vocabulary' ? 'Vocabulary builder' : active === 'Grammar' ? 'Grammar studio' : `${active} practice`;

  function markComplete(title) {
    setDone(prev => prev.includes(title) ? prev : [...prev, title]);
    setSelected(null);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">9</div>
          <div><strong>IELTS 9</strong><span>ACADEMY</span></div>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>×</button>
        </div>
        <div className="side-label">YOUR SPACE</div>
        <div className="profile-mini">
          <div className="avatar">S</div>
          <div><strong>Student account</strong><span>Personal learning space</span></div>
        </div>
        <nav>
          {nav.map((item, i) => (
            <React.Fragment key={item.label}>
              {item.group && <div className="side-label nav-group">{item.group}</div>}
              <button className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => { setActive(item.label); setMenuOpen(false); setQuery(''); }}>
                <span className="nav-icon">{item.icon}</span>{item.label}
                {item.label === 'Mock tests' && <span className="soon-dot" />}
              </button>
            </React.Fragment>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="sparkle">✦</div>
            <strong>Your next band starts here.</strong>
            <p>Build a consistent study routine and track your progress.</p>
            <button onClick={() => setActive('My progress')}>View my progress <span>→</span></button>
          </div>
          <div className="side-foot">IELTS 9 Academy <span>•</span> Learning preview</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <div className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search lessons..." /></div>
            <button className="icon-button" aria-label="Notifications">♧<i /></button>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR IELTS JOURNEY</div>
              <h1>{heading}<span className="period">.</span></h1>
              <p className="subtitle">Small, focused steps. Stronger skills. A higher band score.</p>
            </div>
            <div className="date-pill"><span>◷</span> Your study space</div>
          </div>

          {active === 'Overview' && <>
            <section className="hero-card">
              <div className="hero-copy">
                <div className="hero-kicker"><span /> A CLEARER WAY TO PREPARE</div>
                <h2>Make every study<br />session <em>count.</em></h2>
                <p>Build the skills, confidence and exam strategy to perform at your best on test day.</p>
                <button className="primary-button" onClick={() => setActive('Listening')}>Explore your lessons <span>→</span></button>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                <div className="score-card"><span className="score-label">YOUR AMBITION</span><strong>9.0</strong><span className="score-caption">A goal worth working for</span><div className="score-line"><i /></div></div>
                <div className="floating-note note-one">✦ Focus on progress</div>
                <div className="floating-note note-two">↗ One lesson at a time</div>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card"><div className="stat-top"><span>LESSONS COMPLETED</span><b className="stat-icon blue-bg">✓</b></div><strong>{done.length}<small> / 104</small></strong><div className="stat-foot">Your learning journey has started</div></div>
              <div className="stat-card"><div className="stat-top"><span>SKILLS IN FOCUS</span><b className="stat-icon violet-bg">◇</b></div><strong>04<small> core skills</small></strong><div className="stat-foot">A balanced IELTS preparation plan</div></div>
              <div className="stat-card"><div className="stat-top"><span>DAILY CONSISTENCY</span><b className="stat-icon amber-bg">✦</b></div><strong>Build<small> your streak</small></strong><div className="stat-foot">A little practice makes a difference</div></div>
            </section>

            <section className="section-block">
              <div className="section-heading"><div><div className="eyebrow">YOUR FOUR PILLARS</div><h3>Develop every skill</h3></div><button className="text-link" onClick={() => setActive('My progress')}>View progress <span>→</span></button></div>
              <div className="skill-grid">
                {skills.map(s => <button className="skill-card" key={s.name} onClick={() => setActive(s.name)}>
                  <div className={`skill-icon ${s.color}`}>{s.icon}</div><div className="skill-title-row"><h4>{s.name}</h4><span>→</span></div><p>{s.desc}</p>
                  <div className="progress-meta"><span>{s.lessons} lessons</span><strong>{s.progress}%</strong></div><div className="progress-track"><i className={s.color} style={{width: `${s.progress}%`}} /></div>
                </button>)}
              </div>
            </section>
          </>}

          {active === 'My progress' && <section className="progress-panel">
            <div className="progress-intro"><div className="big-progress">✦</div><div><h3>Your progress, at your pace</h3><p>Complete lessons to build your personal learning record. Your progress is currently saved in this browser preview.</p></div></div>
            <div className="overall-progress"><div><span>LESSONS COMPLETED</span><strong>{done.length} <small>/ {lessons.length}</small></strong></div><div className="progress-track"><i style={{width: `${done.length / lessons.length * 100}%`}} /></div></div>
            {skills.map(s => <div className="progress-skill" key={s.name}><span>{s.icon}　{s.name}</span><div className="progress-track"><i className={s.color} style={{width: `${s.progress}%`}} /></div><b>{s.progress}%</b></div>)}
          </section>}

          {active === 'Mock tests' && <section className="mock-panel"><div className="mock-symbol">◷</div><div className="eyebrow">EXAM SIMULATION</div><h3>Practise under exam conditions.</h3><p>Full-length timed mock tests are part of the next development stage. For now, explore the skill lessons and build your foundations.</p><button className="primary-button" onClick={() => setActive('Reading')}>Start with Reading <span>→</span></button></section>}

          {(active === 'Vocabulary' || active === 'Grammar') && <section className="mock-panel"><div className="mock-symbol">{active === 'Vocabulary' ? 'Aa' : '◇'}</div><div className="eyebrow">LEARNING TOOLKIT</div><h3>{active === 'Vocabulary' ? 'Build a more precise vocabulary.' : 'Make accuracy your advantage.'}</h3><p>{active === 'Vocabulary' ? 'Topic-based academic vocabulary, collocations and practice activities will live here.' : 'Focused grammar explanations and exercises for clearer, more accurate IELTS responses will live here.'}</p><button className="primary-button" onClick={() => setActive('Writing')}>Explore Writing lessons <span>→</span></button></section>}

          {(active === 'Overview' || ['Listening','Reading','Writing','Speaking'].includes(active)) && <>
            <section className="section-block lesson-section">
              <div className="section-heading"><div><div className="eyebrow">{active === 'Overview' ? 'CURATED FOR YOUR NEXT STEP' : `${active.toUpperCase()} COLLECTION`}</div><h3>{active === 'Overview' ? 'Recommended lessons' : `${active} lessons`}</h3></div><span className="lesson-count">{filtered.length} LESSONS</span></div>
              <div className="lesson-list">
                {filtered.map((l, i) => <article className="lesson-row" key={l.title}>
                  <div className={`lesson-icon ${l.skill.toLowerCase()}`}>{l.icon}</div><div className="lesson-info"><div className="lesson-meta"><span>{l.skill}</span><i>•</i><span>{l.level}</span></div><h4>{l.title}</h4><p>{l.detail}</p></div><div className="lesson-end"><span className="lesson-time">{l.time}</span><button className="open-lesson" onClick={() => setSelected(l)}>{done.includes(l.title) ? 'Completed ✓' : 'Open lesson →'}</button></div>
                </article>)}
                {filtered.length === 0 && <div className="empty-state">No lessons match that search. Try another keyword.</div>}
              </div>
            </section>
          </>}
          <footer className="footer"><span>IELTS 9 ACADEMY</span><span>Learn with purpose. Progress with confidence.</span><span>Preview version · 2026</span></footer>
        </div>
      </main>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="lesson-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)}>×</button><div className="eyebrow">{selected.skill.toUpperCase()} · {selected.level.toUpperCase()}</div><div className="modal-icon">{selected.icon}</div><h2>{selected.title}</h2><p>{selected.detail}</p><div className="lesson-objective"><strong>In this lesson</strong><span>Understand the key concept and learn a practical method.</span><span>Apply the method to an IELTS-style example.</span><span>Review your learning before moving on.</span></div><div className="modal-actions"><button className="secondary-button" onClick={() => setSelected(null)}>Back to lessons</button><button className="primary-button" onClick={() => markComplete(selected.title)}>Mark as complete ✓</button></div></div></div>}
    </div>
  );
}

export default App;

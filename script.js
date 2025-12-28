// script.js — EduSathi AI interactive features
// Put <script src="script.js"></script> before </body> in index.html

document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.querySelector('.cta button');

  // Create modal HTML once and keep hidden
  const modalHTML = `
  <div id="eduModal" class="edu-modal" aria-hidden="true">
    <div class="edu-modal-backdrop"></div>
    <div class="edu-modal-card" role="dialog" aria-modal="true" aria-labelledby="eduModalTitle">
      <button class="edu-close" title="Close">&times;</button>
      <h2 id="eduModalTitle">Start Your Journey</h2>
      <form id="eduForm" class="edu-form">
        <label>Name
          <input type="text" id="eduName" placeholder="Your name" required>
        </label>
        <label>Email
          <input type="email" id="eduEmail" placeholder="example@mail.com" required>
        </label>
        <label>Stream
          <select id="eduStream" required>
            <option value="">-- Choose stream --</option>
            <option value="engineering">Engineering</option>
            <option value="arts">Arts</option>
            <option value="commerce">Commerce</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>Goal
          <select id="eduGoal" required>
            <option value="">-- Choose goal --</option>
            <option value="job">Get a Job</option>
            <option value="higher">Higher Studies</option>
            <option value="freelance">Freelancing</option>
            <option value="competitive">Competitive Exams</option>
          </select>
        </label>
        <label>Experience (brief)
          <textarea id="eduExp" placeholder="Any projects, internships, or 'No experience'"></textarea>
        </label>
        <label>Skills (comma separated)
          <input type="text" id="eduSkills" placeholder="e.g., JavaScript, HTML, Communication">
        </label>

        <div class="edu-actions">
          <button type="button" id="suggestBtn">Suggest Roadmap</button>
          <button type="submit" id="generateBtn">Generate Resume</button>
        </div>
      </form>

      <div id="eduResult" class="edu-result" hidden>
        <h3>Resume Preview</h3>
        <pre id="resumeText" readonly></pre>
        <div class="edu-result-actions">
          <button id="copyBtn">Copy</button>
          <button id="downloadBtn">Download .txt</button>
          <button id="editBtn">Edit</button>
        </div>
      </div>
    </div>
  </div>
  `;

  // Append to body
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Basic styles for modal (so you don't need to modify css file)
  const style = document.createElement('style');
  style.textContent = `
  .edu-modal { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; z-index: 9999; }
  .edu-modal.show { display: flex; }
  .edu-modal-backdrop { position: absolute; inset:0; background: rgba(0,0,0,0.55); backdrop-filter: blur(2px); }
  .edu-modal-card { position: relative; width: 92%; max-width: 720px; background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02)); border-radius: 12px; padding: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.6); color: #e9f7ff; z-index: 2; }
  .edu-modal-card h2 { margin-bottom: 12px; color: #bfeffd; }
  .edu-form label { display: block; margin: 10px 0; font-size: 0.95rem; color:#dbeef6; }
  .edu-form input[type="text"], .edu-form input[type="email"], .edu-form select, .edu-form textarea { width: 100%; padding: 10px 12px; border-radius: 8px; border: none; background: rgba(255,255,255,0.03); color: #e6f7ff; box-shadow: inset 0 1px 0 rgba(255,255,255,0.02); }
  .edu-form textarea { min-height: 70px; resize: vertical; }
  .edu-actions { display:flex; gap:10px; margin-top:12px; }
  .edu-actions button { padding: 10px 14px; border-radius: 8px; border: none; cursor: pointer; }
  #suggestBtn { background: linear-gradient(90deg,#ffb86b,#ff7a7a); color:#051017; }
  #generateBtn { background: linear-gradient(90deg,#6bf8ff,#6b8bff); color:#051017; }
  .edu-close { position:absolute; right:10px; top:8px; background:transparent; border:none; color:#cdeefb; font-size:22px; cursor:pointer; }
  .edu-result { margin-top:16px; background: rgba(0,0,0,0.18); padding:12px; border-radius:8px; }
  .edu-result pre { max-height:320px; overflow:auto; white-space:pre-wrap; word-wrap:break-word; color:#eafcff; background:transparent; padding:6px; }
  .edu-result-actions { display:flex; gap:8px; margin-top:8px; }
  .edu-result-actions button { padding:8px 10px; border-radius:8px; border:none; cursor:pointer; }
  `;
  document.head.appendChild(style);

  // Elements
  const modal = document.getElementById('eduModal');
  const closeBtn = modal.querySelector('.edu-close');
  const form = document.getElementById('eduForm');
  const resultBox = document.getElementById('eduResult');
  const resumeText = document.getElementById('resumeText');
  const suggestBtn = document.getElementById('suggestBtn');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const editBtn = document.getElementById('editBtn');

  // Mappings for suggestions
  const suggestions = {
    engineering: {
      job: {
        skills: ['C/C++','Data Structures','Algorithms','DBMS','Git','System Design basics'],
        roadmap: [
          'Build small projects (DSA-focused)',
          'Contribute to open-source or internships',
          'Prepare for interviews (aptitude + coding)'
        ]
      },
      higher: {
        skills: ['Advanced Algorithms','Research Methodology','Maths/Statistics'],
        roadmap: [
          'Identify specialization (AI/Systems/Networks)',
          'Prepare for GRE/TOEFL / University applications',
          'Publish small research or strong project'
        ]
      },
      freelance: {
        skills: ['Full-stack basics','APIs','Deployment','Client communication'],
        roadmap: [
          'Build portfolio projects',
          'Create Github + personal website',
          'Start with small freelance gigs & scale'
        ]
      },
      competitive: {
        skills: ['Aptitude','Algorithms','Problem-solving'],
        roadmap: [
          'Daily problem practice (1-2 hrs)',
          'Learn patterns & mock tests',
          'Revise basics and previous year papers'
        ]
      }
    },
    arts: {
      job: {
        skills: ['Communication','Content Writing','Adobe Suite or Figma'],
        roadmap: [
          'Create a portfolio of creative works',
          'Build a blog or social media presence',
          'Apply for internships in relevant fields'
        ]
      },
      higher: {
        skills: ['Research methods','Critical writing'],
        roadmap: [
          'Short courses on research methods',
          'Prepare statement of purpose',
          'Identify supervisors and programs'
        ]
      },
      freelance: {
        skills: ['Content creation','Social media management'],
        roadmap: [
          'Create content samples',
          'Pitch to small clients',
          'Use freelance platforms and network'
        ]
      },
      competitive: {
        skills: ['General knowledge','Specific subject prep'],
        roadmap: [
          'Collect syllabus & previous papers',
          'Set daily study plan',
          'Take mock tests and analyze'
        ]
      }
    },
    commerce: {
      job: {
        skills: ['Accounting basics','Excel','Tally','Business communication'],
        roadmap: [
          'Certifications (e.g., Tally, Excel)',
          'Internships with bookkeeping or finance teams',
          'Build a small portfolio of financial analysis'
        ]
      },
      higher: {
        skills: ['Statistics','Finance','Research methods'],
        roadmap: [
          'Prepare for CA/CMA/BBA/MBA entrance or relevant exams',
          'Take related certifications',
          'Gain internship exposure'
        ]
      },
      freelance: {
        skills: ['Bookkeeping','GST basics','Quickbooks'],
        roadmap: [
          'Offer small bookkeeping services',
          'Create clear pricing & portfolio',
          'Use accounting platforms'
        ]
      },
      competitive: {
        skills: ['Quant aptitude','Commercial law basics'],
        roadmap: [
          'Collect syllabus & plan schedule',
          'Practice mock tests',
          'Revision and topic-wise notes'
        ]
      }
    },
    other: {
      job: {
        skills: ['Core domain skills','Soft skills'],
        roadmap: ['Identify transferable skills','Build relevant projects or certificates']
      },
      higher: {
        skills: ['Subject-specific skills'],
        roadmap: ['Research programs and prerequisites']
      },
      freelance: {
        skills: ['Depends on chosen freelance niche'],
        roadmap: ['Start small, build portfolio, get reviews']
      },
      competitive: {
        skills: ['Exam-specific skills'],
        roadmap: ['Syllabus, mock tests, revision']
      }
    }
  };

  // Helpers
  function showModal() {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Reset view to form
    resultBox.hidden = true;
    form.hidden = false;
  }
  function hideModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open modal on button
  startBtn.addEventListener('click', showModal);
  // Close handlers
  closeBtn.addEventListener('click', hideModal);
  modal.querySelector('.edu-modal-backdrop').addEventListener('click', hideModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  // Suggest Roadmap logic
  suggestBtn.addEventListener('click', () => {
    const stream = document.getElementById('eduStream').value || 'other';
    const goal = document.getElementById('eduGoal').value || 'job';
    const pick = (suggestions[stream] && suggestions[stream][goal]) ? suggestions[stream][goal] : suggestions.other.job;

    // Fill skills input with suggested skills
    const skillsInput = document.getElementById('eduSkills');
    skillsInput.value = pick.skills.join(', ');

    // Create a short toast-like message (simple)
    showTemporaryMessage('Suggested skills & roadmap filled. Edit if needed.');
  });

  function showTemporaryMessage(msg, ms = 2200) {
    const t = document.createElement('div');
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed', bottom: '18px', left: '50%', transform: 'translateX(-50%)',
      background: 'rgba(0,0,0,0.6)', color: '#eafcff', padding: '10px 14px', borderRadius: '8px', zIndex: 99999
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  // On submit generate resume text
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('eduName').value.trim();
    const email = document.getElementById('eduEmail').value.trim();
    const stream = document.getElementById('eduStream').value;
    const goal = document.getElementById('eduGoal').value;
    const exp = document.getElementById('eduExp').value.trim() || 'No professional experience yet.';
    const skills = document.getElementById('eduSkills').value.split(',').map(s => s.trim()).filter(Boolean);

    if (!name || !email || !stream || !goal) {
      showTemporaryMessage('Please fill required fields (name, email, stream, goal).');
      return;
    }

    const resume = buildResume({name, email, stream, goal, exp, skills});
    resumeText.textContent = resume;
    form.hidden = true;
    resultBox.hidden = false;
    modal.querySelector('.edu-modal-card').scrollIntoView({behavior: 'smooth'});
  });

  function buildResume({name, email, stream, goal, exp, skills}) {
    const title = `${name} — ${capitalizeFirst(stream)} student / Aspiring ${readableGoal(goal)}`;
    const skillsLine = skills.length ? skills.join(', ') : 'Skills not provided';
    const summary = `Summary:
I am ${name}, a ${capitalizeFirst(stream)} student aiming for ${readableGoal(goal)}. ${exp}`;

    // Suggested mini roadmap for the resume (pick from suggestions if available)
    const pick = (suggestions[stream] && suggestions[stream][goal]) ? suggestions[stream][goal] : suggestions.other.job;
    const roadmap = `Roadmap (short):
- ${pick.roadmap.join('\n- ')}`;

    const contact = `Contact:
Email: ${email}`;

    const projects = `Projects / Experience:
${exp}`;

    return [title, '', contact, '', summary, '', 'Skills:', skillsLine, '', projects, '', roadmap].join('\n');
  }

  function capitalizeFirst(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function readableGoal(g) {
    return g === 'job' ? 'a job' :
           g === 'higher' ? 'higher studies' :
           g === 'freelance' ? 'freelancing' :
           g === 'competitive' ? 'competitive exams' : g;
  }

  // Copy button
  copyBtn.addEventListener('click', async () => {
    const text = resumeText.textContent;
    try {
      await navigator.clipboard.writeText(text);
      showTemporaryMessage('Resume copied to clipboard ✅');
    } catch (err) {
      showTemporaryMessage('Could not copy — your browser may block clipboard access.');
    }
  });

  // Download button
  downloadBtn.addEventListener('click', () => {
    const text = resumeText.textContent;
    const blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (document.getElementById('eduName').value.trim() || 'resume') + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Edit button - return to form with existing values
  editBtn.addEventListener('click', () => {
    resultBox.hidden = true;
    form.hidden = false;
  });

});
fetch("http://localhost:5000/api/journey", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Rahul",
    email: "rahul@gmail.com",
    stream: "engineering",
    goal: "job",
    skills: ["HTML", "CSS", "JS"]
  })
})
.then(res => res.json())
.then(data => console.log(data));

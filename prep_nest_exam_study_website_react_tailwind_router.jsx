import React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, FileQuestion, NotepadText, GraduationCap, Search, Sparkles, LogIn, UploadCloud, CheckCircle, Calculator } from "lucide-react";

// Simple utility for active nav styling
const NavItem = ({ to, label, icon: Icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-2 px-3 py-2 rounded-xl transition hover:bg-gray-100 ${
        isActive ? "bg-gray-100" : ""
      }`
    }
  >
    <Icon className="w-4 h-4" />
    <span className="text-sm">{label}</span>
  </NavLink>
);

const Layout = ({ children }) => (
  <div className="min-h-screen bg-white text-gray-900">
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          <span className="font-semibold text-lg">PrepNest</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <NavItem to="/subjects" label="Subjects" icon={BookOpen} />
          <NavItem to="/notes" label="Notes" icon={NotepadText} />
          <NavItem to="/question-bank" label="Question Bank" icon={FileQuestion} />
          <NavItem to="/past-papers" label="Past Papers" icon={GraduationCap} />
          <NavItem to="/pricing" label="Pricing" icon={Sparkles} />
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm hover:shadow"
          >
            <LogIn className="w-4 h-4" /> Log in
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-2xl bg-black text-white px-4 py-2 text-sm hover:opacity-90"
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
    <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    <footer className="border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3"><Sparkles className="w-5 h-5" /><span className="font-semibold">PrepNest</span></div>
          <p className="text-gray-600">Exam prep made simple. Original notes, smart quizzes, past paper trackers.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Resources</h4>
          <ul className="space-y-1 text-gray-700">
            <li><Link to="/notes" className="hover:underline">Notes</Link></li>
            <li><Link to="/question-bank" className="hover:underline">Question Bank</Link></li>
            <li><Link to="/past-papers" className="hover:underline">Past Papers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Subjects</h4>
          <ul className="space-y-1 text-gray-700">
            <li><Link to="/subjects#gcse" className="hover:underline">GCSE / IGCSE</Link></li>
            <li><Link to="/subjects#as" className="hover:underline">AS / A Level</Link></li>
            <li><Link to="/subjects#cbse" className="hover:underline">CBSE</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Company</h4>
          <ul className="space-y-1 text-gray-700">
            <li><Link to="/pricing" className="hover:underline">Pricing</Link></li>
            <li><a className="hover:underline" href="#">Terms</a></li>
            <li><a className="hover:underline" href="#">Privacy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
);

const Home = () => (
  <div className="space-y-16">
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">Your exams, simplified.</h1>
        <p className="mt-4 text-lg text-gray-700">PrepNest gives you concise notes, smart practice, and a clean tracker — all in one place.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/signup" className="rounded-2xl bg-black text-white px-5 py-3">Start free</Link>
          <Link to="/notes" className="rounded-2xl border px-5 py-3">Browse notes</Link>
        </div>
        <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
          <CheckCircle className="w-4 h-4" /> No copying: all sample content here is original.
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="p-6 rounded-2xl border shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Search className="w-5 h-5" />
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Search topics e.g. Pythagoras, Electrolysis, Photosynthesis" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { title: "Concise Notes", icon: NotepadText, desc: "One-page topic summaries with examples." },
            { title: "Smart Questions", icon: FileQuestion, desc: "Auto-generated MCQs & step-by-steps." },
            { title: "Past Papers", icon: GraduationCap, desc: "Tag, track, and time your practice." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border p-4">
              <f.icon className="w-5 h-5 mb-2" />
              <p className="font-medium">{f.title}</p>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>

    <section className="grid md:grid-cols-3 gap-4">
      {[
        { name: "IGCSE Maths", tag: "Popular", path: "/notes/maths-igcse" },
        { name: "CBSE Science", tag: "New", path: "/notes/cbse-science" },
        { name: "A Level Chemistry", tag: "Advanced", path: "/notes/a-chem" },
      ].map((s) => (
        <Link key={s.name} to={s.path} className="rounded-2xl border p-5 hover:shadow">
          <div className="text-xs text-gray-500 mb-2">{s.tag}</div>
          <div className="font-semibold">{s.name}</div>
          <div className="text-sm text-gray-600 mt-1">Explore structured notes, examples, and quick checks.</div>
        </Link>
      ))}
    </section>

    <section className="rounded-2xl border p-6">
      <h3 className="text-xl font-semibold mb-3">Upload your own resources</h3>
      <p className="text-gray-700 mb-4">Keep PrepNest legit: upload only materials you created or have the right to share.</p>
      <div className="flex items-center gap-3">
        <UploadCloud className="w-5 h-5" />
        <button className="rounded-2xl border px-4 py-2">Upload PDF/Notes</button>
      </div>
    </section>
  </div>
);

const Subjects = () => (
  <div className="space-y-8">
    <h2 className="text-2xl font-semibold">Subjects</h2>
    <div id="gcse" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {["Maths", "Physics", "Chemistry", "Biology", "Geography", "Economics"].map((s) => (
        <div key={s} className="rounded-2xl border p-5">
          <div className="font-medium">GCSE / IGCSE {s}</div>
          <div className="text-sm text-gray-600">Syllabus-aligned topic list and practice sets.</div>
        </div>
      ))}
    </div>
    <div id="as" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {["Maths", "Chemistry", "Physics", "Computer Science"].map((s) => (
        <div key={s} className="rounded-2xl border p-5">
          <div className="font-medium">AS / A Level {s}</div>
          <div className="text-sm text-gray-600">Concise revision notes & exam-style questions.</div>
        </div>
      ))}
    </div>
    <div id="cbse" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {["Class 9", "Class 10", "Class 11", "Class 12"].map((s) => (
        <div key={s} className="rounded-2xl border p-5">
          <div className="font-medium">CBSE {s}</div>
          <div className="text-sm text-gray-600">Notes, formulas, and sample papers.</div>
        </div>
      ))}
    </div>
  </div>
);

const Notes = () => (
  <div className="space-y-8">
    <div className="flex items-center gap-2">
      <NotepadText className="w-5 h-5" />
      <h2 className="text-2xl font-semibold">Topic Notes</h2>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      <Link to="/notes/maths-igcse" className="rounded-2xl border p-5 hover:shadow">
        <div className="font-semibold flex items-center gap-2"><Calculator className="w-4 h-4" />IGCSE Maths</div>
        <div className="text-sm text-gray-600">Numbers, Algebra, Geometry, Statistics</div>
      </Link>
      <Link to="/notes/a-chem" className="rounded-2xl border p-5 hover:shadow">
        <div className="font-semibold">A Level Chemistry</div>
        <div className="text-sm text-gray-600">Bonding, Thermodynamics, Kinetics, Organic</div>
      </Link>
    </div>
  </div>
);

const IGCSEMathsNotes = () => (
  <article className="prose max-w-none">
    <h1>IGCSE Maths – Pythagoras & Trigonometry (Concise)</h1>
    <h3>Pythagoras Theorem</h3>
    <p>In a right-angled triangle with hypotenuse <em>c</em> and legs <em>a</em>, <em>b</em>, we have <em>a² + b² = c²</em>. This only holds when the angle between <em>a</em> and <em>b</em> is 90°.</p>
    <ul>
      <li>To find a leg: <em>a = √(c² − b²)</em>.</li>
      <li>Distance in the plane between (x₁, y₁) and (x₂, y₂): <em>√[(x₂−x₁)² + (y₂−y₁)²]</em>.</li>
    </ul>
    <h4>Example</h4>
    <p>A ladder of length 5 m leans against a wall, foot 3 m from the wall. Height = <em>√(5² − 3²) = 4 m</em>.</p>
    <h3>Trigonometry in Right Triangles</h3>
    <p>For angle θ, define SOH-CAH-TOA:</p>
    <ul>
      <li><strong>sin θ</strong> = opposite / hypotenuse</li>
      <li><strong>cos θ</strong> = adjacent / hypotenuse</li>
      <li><strong>tan θ</strong> = opposite / adjacent</li>
    </ul>
    <p>Use inverse functions to find angles: θ = sin⁻¹(opp/hyp), etc.</p>
    <h4>Quick Checks</h4>
    <ol>
      <li>Right triangle with hypotenuse 13 and one leg 5. Find the other leg.</li>
      <li>Find sin θ if opposite=7 and hypotenuse=25.</li>
      <li>Find θ if tan θ = 3/4 (θ in degrees).</li>
    </ol>
  </article>
);

const ALvlChemNotes = () => (
  <article className="prose max-w-none">
    <h1>A Level Chemistry – Bonding Snapshot</h1>
    <h3>Ionic vs Covalent</h3>
    <p>Ionic bonding is electrostatic attraction between oppositely charged ions, often formed by electron transfer between metals and non‑metals. Covalent bonds share pairs of electrons between non‑metals.</p>
    <h4>Trends</h4>
    <ul>
      <li>Higher charge and smaller ionic radius → stronger lattice enthalpy.</li>
      <li>Greater electronegativity difference → more polar bond character.</li>
    </ul>
    <h4>Practice Prompts</h4>
    <ol>
      <li>Explain why MgO has higher melting point than NaCl.</li>
      <li>Predict the bond angle in NH₃ and justify with electron pair repulsion.</li>
    </ol>
  </article>
);

const QuestionBank = () => (
  <div>
    <div className="flex items-center gap-2 mb-4">
      <FileQuestion className="w-5 h-5" />
      <h2 className="text-2xl font-semibold">Question Bank</h2>
    </div>
    <div className="rounded-2xl border divide-y">
      {[{
        q: "A right triangle has legs 6 cm and 8 cm. Find the hypotenuse.",
        a: ["10 cm", "12 cm", "7 cm", "14 cm"],
        correct: 0,
        explain: "By Pythagoras: √(6²+8²)=√(36+64)=√100=10."
      }, {
        q: "Which factor most increases lattice enthalpy magnitude?",
        a: ["Bigger ions", "Lower charge", "Shorter ion distance", "More electrons shared"],
        correct: 2,
        explain: "Stronger attraction with smaller radii → shorter distance."
      }].map((item, i) => (
        <Question key={i} {...item} />
      ))}
    </div>
  </div>
);

const Question = ({ q, a, correct, explain }) => {
  const [choice, setChoice] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <div className="p-4">
      <div className="font-medium mb-2">{q}</div>
      <div className="grid sm:grid-cols-2 gap-2">
        {a.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => setChoice(idx)}
            className={`text-left rounded-xl border px-3 py-2 ${choice===idx?"ring-2 ring-black":""}`}
          >{opt}</button>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => setSubmitted(true)} className="rounded-2xl bg-black text-white px-4 py-2 text-sm">Check</button>
        {submitted && (
          <span className="text-sm">{choice===correct?"Correct!":"Try again."} {submitted && <span className="text-gray-600">{explain}</span>}</span>
        )}
      </div>
    </div>
  );
};

const PastPapers = () => (
  <div className="space-y-6">
    <div className="flex items-center gap-2">
      <GraduationCap className="w-5 h-5" />
      <h2 className="text-2xl font-semibold">Past Papers</h2>
    </div>
    <p className="text-gray-700">Track attempts, tag topics, and time sessions. Upload past papers only if you hold rights to share.</p>
    <div className="rounded-2xl border p-4 flex flex-col md:flex-row gap-3 items-start md:items-center">
      <button className="rounded-2xl border px-4 py-2">Upload PDF</button>
      <div className="text-sm text-gray-600">Supported: PDF. Add tags like “Algebra”, “Kinetics”.</div>
    </div>
    <div className="grid md:grid-cols-2 gap-4">
      {["IGCSE Maths 2023 Paper 2 (Specimen)", "A Level Chem 2024 Paper 1 (Specimen)"].map((p) => (
        <div key={p} className="rounded-2xl border p-4">
          <div className="font-medium">{p}</div>
          <div className="text-sm text-gray-600">Timer | Tag topics | Marking scheme (add your own)</div>
          <button className="mt-3 rounded-2xl bg-black text-white px-4 py-2 text-sm">Start</button>
        </div>
      ))}
    </div>
  </div>
);

const Pricing = () => (
  <div className="grid md:grid-cols-3 gap-4">
    {[
      { name: "Free", price: "$0", features: ["All subjects list", "Sample notes", "5 questions/day"] },
      { name: "Plus", price: "$4.99/mo", features: ["Full notes", "Unlimited questions", "Past-paper tracker"] },
      { name: "Team", price: "$14.99/mo", features: ["Up to 5 students", "Classroom analytics", "Resource uploads"] },
    ].map((tier) => (
      <div key={tier.name} className="rounded-2xl border p-6 hover:shadow">
        <div className="text-sm text-gray-500">{tier.name}</div>
        <div className="text-3xl font-bold">{tier.price}</div>
        <ul className="mt-3 space-y-2 text-sm">
          {tier.features.map((f) => (
            <li key={f} className="flex items-center gap-2"><CheckCircle className="w-4 h-4" />{f}</li>
          ))}
        </ul>
        <button className="mt-4 w-full rounded-2xl bg-black text-white px-4 py-2 text-sm">Choose {tier.name}</button>
      </div>
    ))}
  </div>
);

const Login = () => (
  <div className="max-w-md mx-auto rounded-2xl border p-6">
    <h2 className="text-2xl font-semibold mb-4">Log in</h2>
    <form className="space-y-3">
      <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" />
      <input className="w-full border rounded-xl px-3 py-2" placeholder="Password" type="password" />
      <button className="w-full rounded-2xl bg-black text-white px-4 py-2">Continue</button>
    </form>
  </div>
);

const Signup = () => (
  <div className="max-w-md mx-auto rounded-2xl border p-6">
    <h2 className="text-2xl font-semibold mb-4">Create your account</h2>
    <form className="space-y-3">
      <input className="w-full border rounded-xl px-3 py-2" placeholder="Name" />
      <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" />
      <input className="w-full border rounded-xl px-3 py-2" placeholder="Password" type="password" />
      <button className="w-full rounded-2xl bg-black text-white px-4 py-2">Create account</button>
    </form>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/maths-igcse" element={<IGCSEMathsNotes />} />
          <Route path="/notes/a-chem" element={<ALvlChemNotes />} />
          <Route path="/question-bank" element={<QuestionBank />} />
          <Route path="/past-papers" element={<PastPapers />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

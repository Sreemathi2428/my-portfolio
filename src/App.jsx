import { useForm, ValidationError } from '@formspree/react'
function App() {
return (
<div className="min-h-screen bg-slate-900 text-white">
<header className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
<div className="text-xl font-bold">PORTFOLIO</div>
<nav className="space-x-4">
<a href="#projects" className="hover:text-sky-400">Projects</a>
<a href="#about" className="hover:text-sky-400">About</a>
<a href="#contact" className="hover:text-sky-400">Contact</a>
</nav>
</header>


  <main className="max-w-5xl mx-auto px-4 py-16 space-y-24">
    {/* Home / Hero */}
    <section id="home" className="space-y-4">
      <p className="text-sky-400 text-sm">Frontend Portfolio</p>
      <h1 className="text-4xl font-bold sm:text-5xl">SREEMATHI</h1>
      <p className="text-lg text-slate-300">
        Frontend developer interested in React, Tailwind CSS and web design.
      </p>
    </section>

    {/* Projects */}
    <section id="projects" className="space-y-6">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="bg-slate-800 p-4 rounded-lg">
          <h3 className="text-xl font-semibold">Project 1</h3>
          <p className="text-sm text-slate-300">
            Short description of your project.
          </p>
          <div className="mt-2 text-sm">
            <a href="#" className="text-sky-400 mr-4">Live demo</a>
            <a href="#" className="text-sky-400">GitHub</a>
          </div>
        </div>

        <div className="bg-slate-800 p-4 rounded-lg">
          <h3 className="text-xl font-semibold">Project 2</h3>
          <p className="text-sm text-slate-300">
            Short description of your second project.
          </p>
          <div className="mt-2 text-sm">
            <a href="#" className="text-sky-400 mr-4">Live demo</a>
            <a href="#" className="text-sky-400">GitHub</a>
          </div>
        </div>
      </div>
    </section>
        {/* About */}
    <section id="about" className="space-y-4">
      <h2 className="text-2xl font-semibold">About</h2>
      <p className="text-slate-300">
        I&apos;m Sreemathi, a B.E. CSE student at SRIET with a strong interest in frontend
        development, React, and modern UI design.
      </p>
      <p className="text-slate-300">
        I enjoy building clean, responsive web interfaces and I&apos;m actively looking for
        internship opportunities where I can grow my skills and contribute to real projects.
      </p>
    </section>

    {/* Skills */}
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        <li className="bg-slate-800 px-3 py-1 rounded-full text-sm">HTML</li>
        <li className="bg-slate-800 px-3 py-1 rounded-full text-sm">CSS</li>
        <li className="bg-slate-800 px-3 py-1 rounded-full text-sm">JavaScript</li>
        <li className="bg-slate-800 px-3 py-1 rounded-full text-sm">React</li>
        <li className="bg-slate-800 px-3 py-1 rounded-full text-sm">Tailwind CSS</li>
      </ul>
    </section>

     {/* Contact */}
 <section id="contact" className="space-y-4">
   <h2 className="text-2xl font-semibold">Contact</h2>
   <p className="text-slate-300">
     Feel free to reach out for internships, collaborations, or feedback on my work.
   </p>

   <ContactForm />
 </section>


    

  </main>
</div>
)
}

export default App
function ContactForm() {
const [state, handleSubmit] = useForm('mzznbrrd')

if (state.succeeded) {
return <p className="text-sky-400">Thank you! Your message has been sent.</p>
}

return (
<form onSubmit={handleSubmit} className="space-y-4 max-w-md">
<div>
<label className="block text-sm mb-1" htmlFor="email">
Email
</label>
<input id="email" type="email" name="email" required className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500" />
<ValidationError prefix="Email" field="email" errors={state.errors} />
</div>

  <div>
    <label className="block text-sm mb-1" htmlFor="message">
      Message
    </label>
    <textarea
      id="message"
      name="message"
      required
      rows="4"
      className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500"
    />
    <ValidationError prefix="Message" field="message" errors={state.errors} />
  </div>

  <button
    type="submit"
    disabled={state.submitting}
    className="rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-white hover:bg-sky-600 disabled:opacity-60"
  >
    Send message
  </button>
</form>
)
}
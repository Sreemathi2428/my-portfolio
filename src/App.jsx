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

        {/* Projects - NOW 3 PROJECTS */}
        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* PROJECT 1: TaskFlow (KEEP) */}
            <div className="bg-slate-800 p-4 rounded-lg transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl hover:border hover:border-sky-400 hover:bg-slate-900">
              <h3 className="text-xl font-semibold text-slate-100">
                TaskFlow – Todo Manager
              </h3>
              <p className="text-slate-300 text-sm mt-2">
                A responsive task manager with filters and local storage so tasks stay saved even after refresh.
              </p>
              <p className="text-slate-400 text-xs mt-3">
                React · JavaScript · Tailwind CSS
              </p>
              <div className="mt-2 text-sm flex gap-4">
                <a
                  href="https://taskflow-todo-one.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:text-sky-300 font-medium"
                >
                  Live demo
                </a>
                <a
                  href="https://github.com/Sreemathi2428/taskflow-todo"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:text-sky-300 font-medium"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* PROJECT 2: Weatherly (KEEP) */}
            <div className="bg-slate-800 p-4 rounded-lg transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl hover:border hover:border-sky-400 hover:bg-slate-900">
              <h3 className="text-xl font-semibold">Weatherly – City Weather App</h3>
              <p className="text-sm text-slate-300">
                A sleek weather dashboard to view current conditions for any city using the OpenWeatherMap API.
              </p>
              <p className="text-slate-400 text-xs mt-3">
                React · JavaScript · OpenWeatherMap API
              </p>
              <div className="mt-2 text-sm">
                <a
                  href="https://weatherly-weather-5l54.vercel.app/"
                  className="text-sky-400 mr-4"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo
                </a>
                <a
                  href="https://github.com/Sreemathi2428/weatherly-weather"
                  className="text-sky-400"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* PROJECT 3: Smart Duplicate Finder (NEW!) */}
            <div className="bg-slate-800 p-4 rounded-lg transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl hover:border hover:border-sky-400 hover:bg-slate-900">
              <h3 className="text-xl font-semibold text-slate-100">Smart Duplicate Finder</h3>
              <p className="text-slate-300 text-sm mt-2">
                React app detects exact file duplicates (MD5 hash 100% accurate) + similar images (97% match). Drag-drop cleanup with glass morphism UI.
              </p>
              <p className="text-slate-400 text-xs mt-3">
                React 18 · TailwindCSS · MD5 Hashing · Vercel
              </p>
              <div className="mt-2 text-sm flex gap-4">
                <a
                  href="https://smart-duplicate-finder-sreemathi-2428.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:text-sky-300 font-medium"
                >
                  Live demo
                </a>
                <a
                  href="https://github.com/Sreemathi2428/smart-duplicate-finder"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-400 hover:text-sky-300 font-medium"
                >
                  GitHub
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="space-y-4">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="text-slate-300">
            I'm Sreemathi, a B.E. CSE student at SRIET with a strong interest in frontend
            development, React, and modern UI design.
          </p>
          <p className="text-slate-300">
            I enjoy building clean, responsive web interfaces and I'm actively looking for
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
        <input 
          id="email" 
          type="email" 
          name="email" 
          required 
          className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-500" 
        />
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

export default App;

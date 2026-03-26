import FadeInSection from './FadeInSection'

const projects = [
  {
    title: 'Weather App',
    description:
      'A real-time weather application that displays current conditions, forecasts, and hourly data for any location worldwide. Built with a clean UI and responsive design.',
    tags: ['React', 'OpenWeather API', 'Tailwind CSS'],
    emoji: '🌤️',
    gradient: 'from-blue-50 to-sky-100 dark:from-blue-950 dark:to-sky-900',
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-100 dark:border-blue-900',
  },
  {
    title: 'To-Do List',
    description:
      'A productivity-focused task management app with drag-and-drop reordering, priority levels, due dates, and local storage persistence. Simple, fast, and intuitive.',
    tags: ['Next.js', 'TypeScript', 'Framer Motion'],
    emoji: '✅',
    gradient: 'from-emerald-50 to-teal-100 dark:from-emerald-950 dark:to-teal-900',
    accent: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-100 dark:border-emerald-900',
  },
  {
    title: 'Project Dashboard',
    description:
      'An enterprise project management dashboard with kanban boards, Gantt charts, team workload views, and real-time progress tracking across multiple projects.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    emoji: '📊',
    gradient: 'from-violet-50 to-purple-100 dark:from-violet-950 dark:to-purple-900',
    accent: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-100 dark:border-violet-900',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-white dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        <FadeInSection>
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-2 text-center">
            My Work
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Featured Projects
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <FadeInSection key={project.title} delay={i * 0.1}>
              <div
                className={`flex flex-col rounded-2xl border ${project.border} overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 h-full`}
              >
                <div className={`bg-gradient-to-br ${project.gradient} p-8 flex items-center justify-center`}>
                  <span className="text-6xl">{project.emoji}</span>
                </div>
                <div className="flex flex-col flex-1 p-6 bg-white dark:bg-slate-800">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex-1 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 ${project.accent}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-full py-2.5 rounded-xl border-2 border-current font-semibold text-sm transition-all hover:bg-indigo-600 hover:border-indigo-600 hover:text-white text-indigo-600 dark:text-indigo-400 dark:hover:bg-indigo-600 dark:hover:border-indigo-600 dark:hover:text-white">
                    View Project
                  </button>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}

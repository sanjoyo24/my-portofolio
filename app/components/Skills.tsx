import FadeInSection from './FadeInSection'

const skills = [
  { name: 'Project Planning', icon: '📋' },
  { name: 'Agile / Scrum', icon: '🔄' },
  { name: 'Risk Management', icon: '🛡️' },
  { name: 'Stakeholder Communication', icon: '🤝' },
  { name: 'Budget Management', icon: '💰' },
  { name: 'Team Leadership', icon: '👥' },
  { name: 'Full Stack Web Developer', icon: '💻' },
  { name: 'JIRA / Confluence', icon: '🗂️' },
  { name: 'Roadmap Planning', icon: '🗺️' },
  { name: 'KPI Tracking', icon: '📊' },
  { name: 'Change Management', icon: '🔧' },
  { name: 'Cross-functional Collaboration', icon: '🌐' },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-slate-50 dark:bg-slate-950"
    >
      <div className="max-w-5xl mx-auto">
        <FadeInSection>
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-2 text-center">
            What I Do
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Skills &amp; Expertise
          </h2>
        </FadeInSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <FadeInSection key={skill.name} delay={i * 0.05}>
              <div className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-slate-100 dark:border-slate-700 text-center">
                <span className="text-3xl">{skill.icon}</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-tight">
                  {skill.name}
                </span>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}

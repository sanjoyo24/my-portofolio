import FadeInSection from './FadeInSection'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        <FadeInSection>
          <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-2 text-center">
            About Me
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Who I Am
          </h2>
        </FadeInSection>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <FadeInSection delay={0.1} className="flex-shrink-0">
            <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900 dark:to-slate-800 flex items-center justify-center shadow-lg">
              <svg
                className="w-24 h-24 text-indigo-400 dark:text-indigo-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2} className="flex-1">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Hi! I&apos;m <strong className="text-slate-900 dark:text-white">Sanjoyo Santoso</strong>, a
              dedicated and results-driven Project Manager with a passion for delivering high-quality
              projects on time and within budget. I specialize in bridging the gap between technical
              teams and stakeholders, ensuring clear communication and aligned goals throughout every
              project lifecycle.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              With experience in Agile methodologies and cross-functional team leadership, I thrive
              in dynamic environments where strategic thinking and adaptability are key. I believe
              great projects are built on great collaboration, and I&apos;m always looking for new
              challenges to take on.
            </p>

            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { label: 'Projects Delivered', value: '25+' },
                { label: 'Years Experience', value: '5+' },
                { label: 'Team Members Led', value: '40+' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stat.value}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

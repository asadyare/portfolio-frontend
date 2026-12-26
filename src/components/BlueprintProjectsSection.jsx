import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowTopRightOnSquareIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import { getHomePageCaseStudies, projectCasePath, projectRepos } from '../data/caseStudies'

export default function BlueprintProjectsSection() {
  return (
    <section id="projects" className="py-24 scroll-mt-24 relative bg-background">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-semibold text-sm text-primary tracking-widest uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-foreground font-display">
            Core <span className="text-gradient-neon">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            AWS account guardrails first (the scanner and the GitLab pipeline), then the secure banking app, the
            healthcare apps, the five-stage cybersecurity roadmap labs, then the portfolio platform (this site plus the
            CI, Kubernetes, scheduled scanning, and threat-model repositories).
          </p>
          <p className="mt-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <DocumentTextIcon className="w-5 h-5" />
              Browse all case studies
            </Link>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {getHomePageCaseStudies().map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={`${project.category}-${project.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-gradient rounded-xl border border-border p-8 hover:border-glow transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-start justify-between mb-5 gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground leading-tight">{project.shortTitle}</h3>
                  </div>

                  <Link
                    to={projectCasePath(project.category, project.slug)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-primary/40 bg-primary/10 hover:bg-primary/20 transition-colors text-sm font-medium text-primary shrink-0"
                  >
                    <DocumentTextIcon className="w-4 h-4" />
                    Case study
                  </Link>
                </div>

                <p className="text-sm text-muted-foreground font-medium mb-4">{project.goal}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {projectRepos(project).map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border hover:border-glow hover:bg-primary/10 transition-colors text-xs text-foreground"
                    >
                      <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                      {repo.label}
                    </a>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-lg bg-secondary/60 text-secondary-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="space-y-2 flex-1">
                  {project.concepts.map((c) => (
                    <div key={c} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

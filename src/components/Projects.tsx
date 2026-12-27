import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/lib/language";

import { projectsContent } from "@/data/projects";
import { skillDetails } from "@/data/skills";
import type { OpenStudy } from "@/data/certifications";
import AccessModel from "./AccessModel";

export type ProjectViewer = {
  openStudy: OpenStudy;
};

const Projects = forwardRef<ProjectViewer>(function Projects(_, ref) {
  const { isArabic, language } = useLanguage();
  const t = projectsContent[language];
  const [activeProject, setActiveProject] = useState<
    (typeof t.projects)[number] | null
  >(null);

  const trigger = useRef<HTMLButtonElement | null>(null);
  useImperativeHandle(ref, () => ({
    openStudy(id, button) {
      const project = t.projects.find((item) => item.studyId === id);
      if (project) {
        trigger.current = button;
        setActiveProject(project);
      }
    },
  }), [t]);

  return (
    <section id="projects" className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            {t.badge}
          </span>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.projects.map((project, index) => (
            <motion.div
              id={project.studyId === "complaints" ? "hospital-projects" : undefined}
              key={`${project.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group scroll-mt-24 flex flex-col overflow-hidden rounded-xl bg-card shadow-card transition-all duration-300 hover:shadow-elevated ${project.organization ? "ring-2 ring-primary/60" : ""}`}
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  loading="lazy"
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="p-6 flex flex-col grow">
                {project.organization && (
                  <div className="text-primary font-bold text-sm mb-2">
                    {t.featured}
                    <p className="font-medium">{project.organization}</p>
                  </div>
                )}
                <h3 className="mb-2 text-xl font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex mt-auto">
                  <Button
                    variant="outline"
                    aria-label={`${t.details} — ${project.title}`}
                    size="sm"
                    className="w-full border-primary/30 hover:bg-primary/5"
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setActiveProject(project);
                    }}
                  >
                    {t.details}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Dialog
          open={Boolean(activeProject)}
          onOpenChange={(open) => {
            if (!open) {
              setActiveProject(null);
            }
          }}
        >
          <DialogContent
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              trigger.current?.focus();
            }}
            className="max-h-[90dvh] max-w-4xl overflow-y-auto pt-12"
          >
            {activeProject && (
              <div className="min-w-0 space-y-6">
                <DialogHeader>
                  <DialogTitle
                    className={
                      isArabic ? "text-right text-2xl" : "text-left text-2xl"
                    }
                  >
                    {activeProject.title}
                  </DialogTitle>
                </DialogHeader>

                {activeProject.organization && (
                  <p className="text-primary">{activeProject.organization}</p>
                )}
                <h3 className="font-bold">{t.overview}</h3>
                <DialogDescription>{activeProject.summary}</DialogDescription>

                <dl className="grid gap-5 sm:grid-cols-2">
                  {Object.entries(activeProject.study).map(([key, value]) => (
                    <div key={key} className={Array.isArray(value) ? "sm:col-span-2" : undefined}>
                      <dt className="font-bold mb-1">
                        {t.labels[key as keyof typeof t.labels]}
                      </dt>
                      <dd className="text-muted-foreground leading-7">
                        {Array.isArray(value) ? (
                          <ul className="mt-3 grid gap-4 sm:grid-cols-2">
                            {value.map(({ title, description }) => (
                              <li key={title} className="rounded-xl border bg-card p-4">
                                <h4 className="mb-2 font-semibold text-primary">{title}</h4>
                                <p>{description}</p>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                {activeProject.skillAreas && (
                  <details className="rounded-xl border bg-muted/30 p-4">
                    <summary className="cursor-pointer font-semibold text-primary">
                      {isArabic ? "المهارات ذات الصلة" : "Related skills"}
                    </summary>
                    {activeProject.skillAreas.map((area) => {
                      const group = skillDetails[language][area];
                      return (
                        <div key={area} className="mt-5">
                          <h4 className="font-semibold">{group.title}</h4>
                          <ul className="mt-2 list-disc space-y-1 ps-5 leading-7 text-muted-foreground marker:text-primary">
                            {group.items.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </div>
                      );
                    })}
                  </details>
                )}
                {activeProject.organization && <AccessModel />}
                {activeProject.privacyNote && (
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-foreground">
                    <span className="font-semibold">{t.privacyTitle} </span>
                    {activeProject.privacyNote}
                  </div>
                )}

                {activeProject.proofDocumentUrl && (
                  <div>
                    <h4 className="mb-3 text-base font-semibold">
                      {activeProject.proofTitle ?? t.proofDefault}
                    </h4>
                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <p className="mb-4 text-sm text-foreground">
                        {activeProject.proofDescription}
                      </p>
                      <Button
                        asChild
                        variant="outline"
                        className="border-primary/30 hover:bg-primary/5"
                      >
                        <a
                          href={activeProject.proofDocumentUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t.viewDocument}
                        </a>
                      </Button>
                    </div>
                  </div>
                )}

                {activeProject.features && (
                  <div>
                    <h4 className="mb-3 text-base font-semibold">
                      {t.features}
                    </h4>
                    <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
                      {activeProject.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="mb-3 text-base font-semibold">
                    {t.technologies}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(activeProject.liveDemoUrl || activeProject.githubUrl) && (
                  <div>
                    <h4 className="mb-3 text-base font-semibold">{t.links}</h4>
                    <div className="flex flex-wrap gap-3">
                      {activeProject.liveDemoUrl && (
                        <Button
                          asChild
                          className="gradient-primary text-primary-foreground"
                        >
                          <a
                            href={activeProject.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.liveDemo}
                          </a>
                        </Button>
                      )}
                      {activeProject.githubUrl && (
                        <Button
                          asChild
                          variant="outline"
                          className="border-primary/30 hover:bg-primary/5"
                        >
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.github}
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                )}

                {activeProject.figmaLink && (
                  <div>
                    <h4 className="mb-3 text-base font-semibold">
                      {t.interfaces}
                    </h4>
                    <a
                      href={activeProject.figmaLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-primary underline"
                    >
                      {t.figma}
                    </a>
                  </div>
                )}

                {activeProject.screenshots && (
                  <div>
                    <h4 className="mb-3 text-base font-semibold">
                      {t.screenshots}
                    </h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {activeProject.screenshots.map((shot) => (
                        <div
                          key={shot.label}
                          className="overflow-hidden rounded-lg border border-border/60 bg-muted/40"
                        >
                          <img
                            loading="lazy"
                            src={shot.src}
                            alt={shot.label}
                            className="h-72 w-full bg-white object-contain"
                          />
                          <div className="px-3 py-2 text-xs text-muted-foreground">
                            {shot.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        <p className="mt-8 text-center text-sm italic text-muted-foreground">
          {t.note}
        </p>
      </div>
    </section>
  );
});

export default Projects;

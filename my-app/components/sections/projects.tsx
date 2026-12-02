import Link from "next/link";
import { ExternalLink, Github, Download } from "lucide-react";
import { featuredProjects, otherProjects } from "@/lib/data";
import ProjectCard from "@/components/projectCard";
import Reveal from "@/components/reveal";
import SectionHeader from "@/components/sectionHeader";

const linkClass =
  "inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-blue-400 transition-colors";

const OtherProjectRow = (props: (typeof otherProjects)[number]) => {
  const { slug, title, description, links } = props;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-5 border-b border-neutral-800">
      <div className="flex-1 min-w-0">
        {slug ? (
          <Link
            href={`/projects/${slug}`}
            className="font-medium hover:text-blue-400 transition-colors"
          >
            {title}
          </Link>
        ) : (
          <span className="font-medium">{title}</span>
        )}
        <p className="mt-1 text-sm text-neutral-400 line-clamp-2">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 shrink-0">
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <Github size={15} />
            GitHub
          </a>
        )}
        {(links.demo || links.preview) && (
          <a
            href={links.demo || links.preview}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
        {links.download && (
          <a
            href={links.download}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <Download size={15} />
            Download
          </a>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeader
          kicker="Projects"
          title="Featured Work"
          description="A selection of products I've designed, built, and shipped."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <Reveal className="mt-16">
            <h3 className="text-sm font-medium uppercase tracking-widest text-neutral-500 mb-2">
              More Projects
            </h3>
            <div>
              {otherProjects.map((project) => (
                <OtherProjectRow key={project.slug} {...project} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Projects;

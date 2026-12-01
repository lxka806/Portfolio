import { useEffect, useRef, useState } from "react";

function ProjectCard({ projects }) {
    const trackRef = useRef(null);
    const projectRefs = useRef([]);
    const [activeProject, setActiveProject] = useState(0);
    const [visibleProjects, setVisibleProjects] = useState(new Set());

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;
        const observer = new IntersectionObserver((entries) => {
            setVisibleProjects((current) => {
                const next = new Set(current);
                entries.forEach((entry) => {
                    if (entry.isIntersecting) next.add(Number(entry.target.dataset.index));
                });
                return next;
            });
            const mostVisible = entries.filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (mostVisible) setActiveProject(Number(mostVisible.target.dataset.index));
        }, { root: track, threshold: [0.55, 0.8] });
        projectRefs.current.forEach((project) => project && observer.observe(project));
        return () => observer.disconnect();
    }, [projects.length]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;
        const onWheel = (event) => {
            if (window.innerWidth <= 767 || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
            event.preventDefault();
            track.scrollBy({ left: event.deltaY, behavior: "smooth" });
        };
        track.addEventListener("wheel", onWheel, { passive: false });
        return () => track.removeEventListener("wheel", onWheel);
    }, []);

    const goToProject = (index) => {
        const nextIndex = Math.max(0, Math.min(index, projects.length - 1));
        projectRefs.current[nextIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
        setActiveProject(nextIndex);
    };

    return (
        <div className="project-showcase">
            <div className="project-showcase__heading">
                <div>
                    <p className="project-eyebrow">Selected work</p>
                    <p className="project-intro">Things I've designed, built and explored.</p>
                </div>
                <div className="project-progress" aria-label={`Project ${activeProject + 1} of ${projects.length}`}>
                    <span>{String(activeProject + 1).padStart(2, "0")}</span>
                    <span className="project-progress__line" aria-hidden="true" />
                    <span>{String(projects.length).padStart(2, "0")}</span>
                </div>
            </div>
            <div className="project-track" ref={trackRef} tabIndex="0" aria-label="Projects">
                {projects.map((project, index) => (
                    <article
                        className={`project-slide ${visibleProjects.has(index) ? "is-visible" : ""}`}
                        data-index={index}
                        key={project.title}
                        ref={(element) => { projectRefs.current[index] = element; }}
                    >
                        <div className="project-slide__meta">
                            <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                            <span>{project.category}</span>
                        </div>
                        <div className="project-slide__content">
                            <div className="project-slide__copy">
                                <h3>{project.title}</h3>
                                <p className="project-slide__tagline">{project.tagline}</p>
                                <p className="project-slide__description">{project.description}</p>
                                <div className="project-slide__tech" aria-label="Technologies used">{project.tech.join(" · ")}</div>
                                <div className="project-slide__links">
                                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer">View Project ↗</a>
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                                </div>
                            </div>
                            <a className="project-slide__image-link" href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} project`}>
                                <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" decoding="async" />
                                <span>View project ↗</span>
                            </a>
                        </div>
                    </article>
                ))}
            </div>
            <div className="project-showcase__footer">
                <button type="button" onClick={() => goToProject(activeProject - 1)} disabled={activeProject === 0}>← Previous</button>
                <button type="button" onClick={() => goToProject(activeProject + 1)} disabled={activeProject === projects.length - 1}>Next →</button>
            </div>
        </div>
    );
}

export default ProjectCard;
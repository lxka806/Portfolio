import HomeImage from "../assets/homeimage2.webp"
import Aboutme from "../assets/aboutimage.webp"
import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa"
import ProjectCard from "../components/ProjectCard";
import LazyRocketScene from "../components/LazyRocketScene"
import Morva from "../assets/Morva.webp"
import Cineva from "../assets/cineva.webp"
import GOA from "../assets/GOA.webp"
import ELI12 from "../assets/ELI12.webp"
import Casino from "../assets/Casino.webp"

function Home() {
    return ( 
        <>
            {/* HOME SECTION - FULLY RESPONSIVE */}
            <section id="home" className="relative w-full h-screen overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 w-full h-full">
                    <img
                        src={HomeImage}
                        className="w-full h-full object-cover"
                        alt="Working Space"
                        fetchPriority="high"
                    />

                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                {/* Main Content */}
                <div className="absolute inset-0 flex items-center justify-center md:justify-start z-10 px-5 sm:px-8 md:px-16 lg:px-20 xl:px-30">

                    <div className="animate-fade-in text-center md:text-left">

                        <h1 className="flex flex-col gap-1 sm:gap-2 text-white drop-shadow-2xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold">

                            <span className="font-thin">
                                Luka
                            </span>

                            Ivanishvili

                        </h1>

                        <p className="text-white/90 text-sm sm:text-lg md:text-xl mt-3 sm:mt-4 font-light tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em]">
                            Full Stack Developer
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6 flex-wrap justify-center md:justify-start">

                            <button className="relative overflow-hidden text-white border-2 border-white px-4 sm:px-6 py-2.5 sm:py-3 w-28 sm:w-32 rounded-[10px] font-medium text-sm sm:text-base transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl group">

                                <a
                                    href="/Luka-Ivanishvili-CV.pdf"
                                    download="Luka-Ivanishvili-CV.pdf"
                                    className="relative z-10"
                                >
                                    Download CV
                                </a>

                                <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                </span>

                            </button>

                            <button className="relative overflow-hidden text-white border-2 border-white px-4 sm:px-6 py-2.5 sm:py-3 w-28 sm:w-32 rounded-[10px] font-medium text-sm sm:text-base transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl group">

                                <a href="#contact">
                                    <span className="relative z-10">
                                        Contact
                                    </span>
                                </a>

                                <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                </span>

                            </button>

                        </div>

                    </div>
                </div>

                {/* Social Icons */}
                <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-0 right-0 md:left-10 lg:left-20 xl:left-29 md:right-auto z-20 flex justify-center md:justify-start gap-3 sm:gap-4 text-white">

                    <a
                        href="https://www.facebook.com/luka.ivanishvili.209690"
                        className="text-xl sm:text-2xl hover:text-blue-500 transition-colors duration-300 hover:scale-110 active:scale-95"
                    >
                        <FaFacebook />
                    </a>

                    <a
                        href="https://www.instagram.com/ivanishvilil774/"
                        className="text-xl sm:text-2xl hover:text-pink-500 transition-colors duration-300 hover:scale-110 active:scale-95"
                    >
                        <FaInstagram />
                    </a>

                    <a
                        href="https://github.com/lxka806"
                        className="text-xl sm:text-2xl hover:text-gray-400 transition-colors duration-300 hover:scale-110 active:scale-95"
                    >
                        <FaGithub />
                    </a>

                </div>

            </section>
            {/* ABOUT SECTION - FULLY RESPONSIVE */}
            <section
    id="about"
    className="relative w-full min-h-screen overflow-hidden py-12 sm:py-16 md:py-20"
>
    {/* Background */}
    <div className="absolute inset-0 w-full h-full">
        <img
            src={Aboutme}
            className="w-full h-full object-cover"
            alt="About Me"
            loading="lazy"
            decoding="async"
        />

        <div className="absolute inset-0 bg-black/50 sm:bg-black/40"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 flex items-center justify-center md:justify-start min-h-screen px-5 sm:px-8 md:px-16 lg:px-20 xl:px-30 py-8 sm:py-12 md:py-16">

        <div className="w-full max-w-3xl mt-8 sm:mt-12 md:mt-20 lg:mt-40">

            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-2 drop-shadow-2xl text-center md:text-left">
                About Me
            </h2>

            <div className="w-16 sm:w-20 h-1 bg-white/40 mb-6 sm:mb-8 mx-auto md:mx-0"></div>

            <div className="space-y-4 sm:space-y-5 text-white/90 text-base sm:text-lg leading-relaxed drop-shadow-lg">

                <p className="text-xl sm:text-2xl font-light text-white/95 leading-snug text-center md:text-left">
                    Hi, I'm Luka  a developer who loves turning ideas into real,
                    interactive experiences.
                </p>

                <p className="pl-3 sm:pl-4 border-l-2 border-white/30 text-left">
                    I started coding out of curiosity, wanting to understand how
                    websites and applications actually work. Since then, I've been
                    learning by building projects and experimenting with new
                    technologies.
                </p>

                <p className="bg-white/5 p-3 sm:p-4 rounded-lg backdrop-blur-sm text-left">
                    I work with{" "}
                    <span className="text-white font-semibold">JavaScript</span>,{" "}
                    <span className="text-white font-semibold">React</span>,{" "}
                    <span className="text-white font-semibold">Node.js</span>,{" "}
                    <span className="text-white font-semibold">Express</span>,{" "}
                    <span className="text-white font-semibold">MongoDB</span>,{" "}
                    <span className="text-white font-semibold">SQL</span>, and{" "}
                    <span className="text-white font-semibold">Django</span>,
                    with a focus on both frontend and backend development.
                </p>

                <p className="text-center text-white/60 text-lg sm:text-xl italic font-light">
                    "I'm always learning, building, and looking for new problems to solve."
                </p>

                <p className="text-xl sm:text-2xl font-bold text-white text-center">
                    I'm not just learning to code I'm learning to build.
                </p>

            </div>
        </div>
    </div>
</section>
            {/* RESUME SECTION - FULLY RESPONSIVE */}
            
<section id="resume" className="relative w-full min-h-screen overflow-hidden py-12 sm:py-16 md:py-20" style={{ background: '#020205' }}>
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-2 drop-shadow-2xl text-center">
            Resume
        </h2>
        <div className="w-16 sm:w-20 h-1 bg-white/40 mx-auto mb-8 sm:mb-10 md:mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Left Column */}
            <div className="space-y-6 sm:space-y-8">

                {/* Software Skills */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Software Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {[
                            "HTML5 / CSS3",
                            "JavaScript",
                            "React",
                            "Vite",
                            "Tailwind CSS",
                            "Node.js",
                            "Express.js",
                            "MongoDB / Mongoose",
                            "SQL",
                            "Django",
                            "Git & GitHub",
                            "REST APIs",
                            "JWT Authentication",
                            "Postman"
                        ].map((skill) => (
                            <span key={skill} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 text-white/90 text-xs sm:text-sm rounded-full border border-white/10 hover:bg-white/20 transition-all duration-300">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Languages */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Languages
                    </h3>
                    <div className="space-y-2">
                        {[
                            ["Georgian", "Native"],
                            ["English", "B2"],
                            ["French", "B1"],
                            ["German", "A1"]
                        ].map(([language, level]) => (
                            <div key={language} className="flex justify-between text-white/90 text-sm sm:text-base">
                                <span>{language}</span>
                                <span className="text-white/60">{level}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Personal Skills */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Personal Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {[
                            "Problem Solving",
                            "Self-Learning",
                            "Creativity",
                            "Teamwork",
                            "Communication",
                            "Adaptability",
                            "Curiosity",
                            "Teaching & Explaining"
                        ].map((skill) => (
                            <span key={skill} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 text-white/90 text-xs sm:text-sm rounded-full border border-white/10 hover:bg-white/20 transition-all duration-300">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Learning & Development */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Learning & Development
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                        Continuously improving my programming skills through hands-on projects,
                        technical documentation, online learning resources, and practical coding challenges.
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3">
                        {[
                            "GitHub",
                            "Codewars",
                            "SoloLearn",
                            "Codecademy"
                        ].map((platform) => (
                            <span key={platform} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white/10 text-white/90 text-xs sm:text-sm rounded-full border border-white/10">
                                {platform}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 sm:space-y-8">

                {/* Experience */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Experience
                    </h3>

                    <div className="space-y-4 sm:space-y-5">

                        {/* Personal Projects */}
                        <div>
                            <h4 className="text-white font-semibold text-base sm:text-lg">
                                Personal Projects
                            </h4>
                            <p className="text-white/70 text-xs sm:text-sm mt-1 leading-relaxed">
                                Designed and developed multiple frontend and full-stack web applications
                                to strengthen my practical development skills.
                            </p>
                            <ul className="list-disc list-inside text-white/70 text-xs sm:text-sm mt-2 space-y-1.5">
                                <li>Built full-stack web applications using the MERN stack.</li>
                                <li>Created responsive and interactive user interfaces with React and Tailwind CSS.</li>
                                <li>Developed REST APIs using Node.js and Express.js.</li>
                                <li>Worked with MongoDB, Mongoose, SQL, and Django.</li>
                                <li>Implemented authentication and user management features.</li>
                                <li>Used Git and GitHub for version control and project development.</li>
                            </ul>
                        </div>

                        {/* Coding & Teaching */}
                        <div className="pt-3 sm:pt-4 border-t border-white/10">
                            <h4 className="text-white font-semibold text-base sm:text-lg">
                                Coding & Teaching
                            </h4>
                            <ul className="list-disc list-inside text-white/70 text-xs sm:text-sm mt-2 space-y-1.5">
                                <li>Volunteer experience helping beginners learn programming and web development.</li>
                                <li>Explained programming concepts through practical examples and exercises.</li>
                                <li>Practiced problem-solving through coding challenges and independent projects.</li>
                                <li>Developed communication, teamwork, and technical explanation skills.</li>
                            </ul>
                        </div>

                        {/* TRINEX */}
                        <div className="pt-3 sm:pt-4 border-t border-white/10">
                            <h4 className="text-white font-semibold text-base sm:text-lg">
                                TRINEX — Web Development Studio
                            </h4>
                            <p className="text-white/70 text-xs sm:text-sm mt-1 leading-relaxed">
                                Co-founded a small web development studio focused on building modern,
                                responsive, and affordable websites for businesses and individuals.
                            </p>
                            <ul className="list-disc list-inside text-white/70 text-xs sm:text-sm mt-2 space-y-1.5">
                                <li>Collaborate with a team to develop website concepts and digital solutions.</li>
                                <li>Build frontend interfaces and implement website functionality.</li>
                                <li>Explore client communication, project planning, and business development.</li>
                            </ul>
                            <a
                                href="https://trinex-studio.netlify.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-3 text-white/80 hover:text-white underline underline-offset-4 text-xs sm:text-sm transition-colors"
                            >
                                Visit TRINEX Website →
                            </a>
                        </div>
                    </div>
                </div>

                {/* Education */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Education
                    </h3>

                    <div className="space-y-4 text-white/80 text-sm sm:text-base">

                        <div>
                            <h4 className="text-white font-semibold">
                                School Education
                            </h4>
                            <p className="text-white/70 text-xs sm:text-sm mt-1">
                                Currently studying at school in Switzerland.
                            </p>
                            <p className="text-white/60 text-xs sm:text-sm mt-2">
                                Relevant subjects: Mathematics, English, French, German, and Science.
                            </p>
                        </div>

                        <div className="pt-3 border-t border-white/10">
                            <h4 className="text-white font-semibold">
                                Self-Taught Web Developer
                            </h4>
                            <p className="text-white/70 text-xs sm:text-sm mt-1 leading-relaxed">
                                Learning web development independently through personal projects,
                                online resources, programming platforms, documentation, and hands-on practice.
                            </p>
                            <p className="text-white/60 text-xs sm:text-sm mt-2">
                                Focus areas: Frontend Development, Full-Stack Development, APIs,
                                Databases, Authentication, and Responsive Design.
                            </p>
                        </div>

                        <div className="pt-3 border-t border-white/10">
                            <h4 className="text-white font-semibold">
                                Practical Learning
                            </h4>
                            <p className="text-white/70 text-xs sm:text-sm mt-1 leading-relaxed">
                                Applying technical knowledge by developing personal applications,
                                experimenting with new technologies, debugging code, and solving
                                real-world development problems.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Career Goals */}
                <div className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10">
                    <h3 className="text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                        Career Goals
                    </h3>
                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                        Motivated aspiring developer looking for opportunities to gain practical
                        experience, contribute to real projects, learn from experienced developers,
                        and continue growing in the software development industry.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

            {/* PROJECTS SECTION - FULLY RESPONSIVE */}
            <section id="projects" className="projects-section">
                <ProjectCard projects={[
                    {
                        title: "MORVA",
                        category: "Language / Platform",
                        tagline: "MY OWN LANGUAGE. + LEARNING PLATFORM.",
                        description: "MORVA is a language I created myself, inspired by Morse code and transformed into my own writing system. I built a platform around it where users can learn the alphabet, practice vocabulary, take quizzes, and track their progress.",
                        tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
                        demoLink: "https://morva-luka.netlify.app/",
                        githubLink: "https://github.com/lxka806/MORVA",
                        image: Morva
                    },
                    {
                        title: "CINEVA",
                        category: "Full-stack / Movies",
                        tagline: "A FULL-STACK MOVIE PLATFORM.",
                        description: "CINEVA is a full-stack movie platform where users can discover movies, view detailed information, and interact with content through likes, saves, ratings, and comments.",
                        tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
                        demoLink: "https://cineva-movies.netlify.app/",
                        githubLink: "https://github.com/lxka806/CINEVA",
                        image: Cineva
                    },
                    {
                        title: "Casino",
                        category: "Full-stack / Gaming",
                        tagline: "A FULL-STACK VIRTUAL CASINO PLATFORM.",
                        description: "Casino is a full-stack virtual gaming platform where users can create accounts, manage virtual credits, and play games such as Blackjack, Roulette, and Slots. The platform includes authentication, game history, leaderboards, user profiles, and a backend system for securely managing game results and credits.",
                        tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
                        demoLink: "https://casino-luka.netlify.app/",
                        githubLink: "https://github.com/lxka806/Casino",
                        image: Casino
                    },
                    {
                        title: "GOA Academy",
                        category: "Full-stack / Education",
                        tagline: "AN INTERACTIVE LEARNING EXPERIENCE.",
                        description: "GOA Academy is a full-stack educational platform I built to create an interactive learning experience for students. It combines a modern interface with backend functionality for managing users, learning content, and data.",
                        tech: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
                        demoLink: "https://goa-academy-luka.netlify.app/",
                        githubLink: "https://github.com/lxka806/GOA_website",
                        image: GOA
                    },
                    {
                        title: "ELI12",
                        category: "React / AI",
                        tagline: "AN AI-POWERED LEARNING ASSISTANT.",
                        description: "ELI12 is an AI-powered learning assistant designed to make difficult topics easier to understand. Users can ask questions and receive simple, clear explanations adapted to their level of understanding.",
                        tech: ["React", "JavaScript", "AI API", "Tailwind CSS"],
                        demoLink: "https://eli12-luka-ivanishvili.netlify.app/",
                        githubLink: "https://github.com/lxka806/ELI12",
                        image: ELI12
                    }
                ]} />
            </section>

            {/* CONTACT SECTION - FULLY RESPONSIVE */}
            <section id="contact" className="contact-section">
                <div className="contact-stage" aria-label="3D rocket illustration">
                    <LazyRocketScene />
                </div>
                <div className="contact-content">
                    <p className="contact-eyebrow">Contact</p>
                    <h2>Let's make something<br /><em>worth exploring.</em></h2>
                    <p className="contact-intro">Have an idea, a question, or a project in mind? Send me a message and I'll get back to you.</p>
                    <form
                        className="contact-form"
                        onSubmit={async (event) => {
                            event.preventDefault();

                            const form = event.currentTarget;

                            try {
                            const { default: emailjs } = await import("@emailjs/browser");
                            await emailjs.sendForm(
                                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                                form,
                                {
                                publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                                }
                            );

                            alert("Message sent successfully!");

                            form.reset();
                            } catch (error) {
                            console.error("EmailJS error:", error);
                            alert("Failed to send message. Please try again.");
                            }
                        }}
                        >
                        <label>
                            <span>Name</span>
                            <input
                            type="text"
                            name="name"
                            autoComplete="name"
                            required
                            />
                        </label>

                        <label>
                            <span>Email</span>
                            <input
                            type="email"
                            name="email"
                            autoComplete="email"
                            required
                            />
                        </label>

                        <label>
                            <span>Message</span>
                            <textarea
                            name="message"
                            rows="4"
                            required
                            />
                        </label>

                        <button type="submit">
                            Send message ↗
                        </button>
                        </form>
                    <div className="contact-socials">
                        <a href="https://www.facebook.com/luka.ivanishvili.209690" className="text-2xl hover:text-blue-500 transition-colors duration-300 hover:scale-110 active:scale-95">
                            <FaFacebook />
                        </a>
                        <a href="https://www.instagram.com/voidy.nx/" className="text-2xl hover:text-pink-500 transition-colors duration-300 hover:scale-110 active:scale-95">
                            <FaInstagram />
                        </a>
                        <a href="https://github.com/lxka806" className="text-2xl hover:text-gray-400 transition-colors duration-300 hover:scale-110 active:scale-95">
                            <FaGithub />
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
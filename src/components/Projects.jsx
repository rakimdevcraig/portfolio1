import ProjectCard from "./ProjectCard";
import EventPlanner from "../assets/EventPlanner.png";
import Messaging from "../assets/messaging.png";
import RoseOrSunflower from "../assets/roseorsunflower.png";

const projects = [
  {
    title: "Event Planner",
    description:
      "App that lets you keep all the pertinent information for an event in one place.",
    github: "https://github.com/rakimdevcraig/Event-Planner",
    live: "https://vercel.com/rakims-projects-e173a8ca/event-planner-bprs",
    image: EventPlanner,
  },
  {
    title: "Real-Time Messenger",
    description:
      "A full-stack messaging app with real-time communication and organized channels.",
    github:
      "https://github.com/rakimdevcraig/Enterprise-App1/tree/main/enterprise%20app",
    live: "https://enterprise-app1.vercel.app/",
    image: Messaging,
  },
  {
    title: "Flower Picker",
    description:
      "App that runs on a model fine-tuned to guess whether the photo you give it is a rose or sunflower.",
    github: null,
    live: "https://huggingface.co/spaces/rcraig617/RoseorSunflower",
    image: RoseOrSunflower,
  },
];

function Projects() {
  return (
    <section id="projects" className="py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-10">
        Projects
      </h1>
      <div className="flex flex-col md:flex-row gap-4">
        {projects.map(project => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;

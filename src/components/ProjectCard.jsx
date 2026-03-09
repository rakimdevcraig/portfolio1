function ProjectCard({ title, description, github, live, image }) {
  return (
    <div className="flex-1 border border-white rounded-lg overflow-hidden flex flex-col">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-sm text-gray-300 mb-4 flex-1">{description}</p>
        <div className="flex gap-3">
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-white rounded px-3 py-2 text-sm hover:bg-white hover:text-black transition-colors"
          >
            Live
          </a>
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center border border-white rounded px-3 py-2 text-sm hover:bg-white hover:text-black transition-colors"
            >
              GitHub
            </a>
          ) : (
            <span className="flex-1 text-center border border-gray-600 rounded px-3 py-2 text-sm text-gray-600 cursor-not-allowed">
              GitHub
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const contacts = [
  {
    icon: <FaGithub size={32} />,
    label: "GitHub",
    href: "https://github.com/rakimdevcraig",
  },
  {
    icon: <FaLinkedin size={32} />,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rakim-craig/",
  },
  {
    icon: <FaEnvelope size={32} />,
    label: "Gmail",
    href: "mailto:rakimcraig617@gmail.com",
  },
];

function Contact() {
  return (
    <section id="contact" className="py-16 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Let's Connect!</h1>
      <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-10">
        Whether you're hiring or just want to build something cool together,
        feel free to reach out!
      </p>
      <div className="flex justify-center gap-8">
        {contacts.map(contact => (
          <a
            key={contact.label}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 hover:text-gray-400 transition-colors"
          >
            {contact.icon}
            <span className="text-sm">{contact.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;

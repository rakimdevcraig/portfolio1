function Header() {
  return (
    <header className="bg-black text-white pt-8">
      <nav className="flex justify-end gap-8">
        <a href="#home" className="hover:text-gray-400">
          Home
        </a>
        <a href="#about" className="hover:text-gray-400">
          About
        </a>
        <a href="#projects" className="hover:text-gray-400">
          Projects
        </a>
        <a href="#contact" className="hover:text-gray-400">
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Header;

export default function Navbar() {
return ( <nav className="fixed top-4 left-0 w-full z-50 px-4 md:px-6">

  <div
    className="
    max-w-7xl
    mx-auto
    bg-slate-900/70
    backdrop-blur-2xl
    border
    border-white/10
    rounded-2xl
    px-6
    md:px-8
    py-4
    flex
    items-center
    justify-between
    shadow-2xl
    shadow-cyan-500/10
    "
  >

    {/* Logo */}

    <a
      href="#home"
      className="flex items-center gap-4"
    >

      <img
        src="/logo.png"
        alt="MTM Logo"
        className="
        w-12
        h-12
        object-contain
        rounded-xl
        "
      />

      <div>

        <h2
          className="
          text-lg
          md:text-2xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          via-blue-400
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          Muhammad Tahir Moeen
        </h2>

        <p className="text-xs text-slate-400 hidden md:block">
          ERP Functional Consultant
        </p>

      </div>

    </a>

    {/* Menu */}

    <div
      className="
      hidden
      lg:flex
      items-center
      gap-8
      text-slate-300
      "
    >

      <a
        href="#home"
        className="hover:text-cyan-400 transition duration-300"
      >
        Home
      </a>

      <a
        href="#about"
        className="hover:text-cyan-400 transition duration-300"
      >
        About
      </a>

      <a
        href="#skills"
        className="hover:text-cyan-400 transition duration-300"
      >
        Skills
      </a>

      <a
        href="#expertise"
        className="hover:text-cyan-400 transition duration-300"
      >
        Expertise
      </a>

      <a
        href="#experience"
        className="hover:text-cyan-400 transition duration-300"
      >
        Experience
      </a>

      <a
        href="#projects"
        className="hover:text-cyan-400 transition duration-300"
      >
        Projects
      </a>

      <a
        href="#contact"
        className="hover:text-cyan-400 transition duration-300"
      >
        Contact
      </a>

    </div>

    {/* Right Button */}

    <a
      href="mailto:tahirmoeen@atssynthetic.com.pk"
      className="
      hidden
      md:inline-flex
      items-center
      px-6
      py-3
      rounded-xl
      bg-gradient-to-r
      from-cyan-500
      via-blue-500
      to-purple-600
      text-white
      font-semibold
      shadow-lg
      shadow-cyan-500/20
      hover:scale-105
      transition-all
      duration-300
      "
    >
      Hire Me
    </a>

  </div>

</nav>

);
}

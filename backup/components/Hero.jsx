import { motion } from "framer-motion";

export default function Hero() {
return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-32"
    >
{/* Background Effects */}

  <div className="hero-grid"></div>

  <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full"></div>

  <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[180px] rounded-full"></div>

  <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">

    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* LEFT SIDE */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <div
          className="
          inline-flex
          items-center
          px-5
          py-2
          rounded-full
          bg-cyan-500/10
          border
          border-cyan-500/20
          text-cyan-400
          mb-8
          "
        >
          ERP Functional Consultant
        </div>

        <h1
        className="
        text-6xl
        md:text-8xl
        xl:text-[100px]
        font-black
        leading-[0.9]
        tracking-[-3px]
       "
     >
        
          Muhammad

          <br />

          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            Tahir Moeen
          </span>
        </h1>

        <p
          className="
          max-w-xl
          text-slate-200
          text-lg
          md:text-xl
          leading-9
          mt-8
          "
        >
          ERP Functional Consultant with 16+ years of experience in
          ERP Implementation, Inventory Management, HRMS,
          Import Management, Business Analytics and
          Enterprise Process Automation.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">

          <div className="glass-card px-5 py-3 rounded-2xl">
            16+ Years Experience
          </div>

          <div className="glass-card px-5 py-3 rounded-2xl">
            ATS Synthetic (Pvt) Ltd
          </div>

          <div className="glass-card px-5 py-3 rounded-2xl">
            Lahore, Pakistan
          </div>

        </div>

        <div className="flex flex-wrap gap-4 mt-10">

          <a
            href="#contact"
            className="
            px-8
            py-4
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
            font-semibold
            hover:scale-105
            transition-all
            duration-300
            "
          >
            Contact Me
          </a>

          <a
            href="/assets/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="
            px-8
            py-4
            rounded-2xl
            glass-card
            "
          >
            Download Resume
          </a>

        </div>

      </motion.div>

      {/* RIGHT SIDE */}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex justify-center"
      >

        <div
          className="
          glass-card
          glow-border
          w-full
          max-w-[450px]
          rounded-[35px]
          p-8
          "
        >

          <div className="flex items-center gap-4 mb-8">

            <img
              src="/assets/profile.jpg"
              alt="Muhammad Tahir Moeen"
              className="
              w-20
              h-20
              rounded-2xl
              object-cover
              border
              border-cyan-500/30
              "
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />

            <div>

              <h3 className="text-xl font-bold">
                Muhammad Tahir Moeen
              </h3>

              <p className="text-slate-400">
                ERP Functional Consultant
              </p>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-4xl font-black text-cyan-400">
                16+
              </h3>

              <p className="text-slate-400">
                Experience
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-4xl font-black text-cyan-400">
                50+
              </h3>

              <p className="text-slate-400">
                Projects
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-4xl font-black text-cyan-400">
                500+
              </h3>

              <p className="text-slate-400">
                Reports
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-5">
              <h3 className="text-4xl font-black text-cyan-400">
                15+
              </h3>

              <p className="text-slate-400">
                ERP Modules
              </p>
            </div>

          </div>

          <div
            className="
            mt-6
            p-5
            rounded-2xl
            bg-cyan-500/5
            border
            border-cyan-500/20
            "
          >

            <p className="text-cyan-400 text-sm">
              CURRENT ORGANIZATION
            </p>

            <h3 className="text-xl font-bold mt-2">
              ATS Synthetic (Pvt) Ltd
            </h3>

            <p className="text-slate-400 mt-2">
              Lahore, Pakistan
            </p>

          </div>

        </div>

      </motion.div>

    </div>

  </div>

</section>

);
}

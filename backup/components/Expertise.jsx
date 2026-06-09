import { motion } from "framer-motion";

export default function Expertise() {
  return (
    <section
           id="expertise"
           className="py-24 px-6"
      >

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div className="text-center mb-16">

            <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
              Expertise
            </p>

            <h2 className="text-4xl md:text-6xl font-black">
              Professional Expertise
            </h2>

          </div>

          <div className="grid lg:grid-cols-2 gap-8">

            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              p-8
              "
            >

              <h3 className="text-3xl font-bold mb-6">
                ERP Functional Consultant
              </h3>

              <p className="text-slate-300 leading-8">
                Experienced ERP Functional Consultant with more than
                16 years of professional experience in ERP
                implementation, inventory management, import
                management, HRMS solutions, reporting systems and
                business process optimization.
              </p>

              <p className="text-slate-400 leading-8 mt-6">
                Passionate about helping organizations streamline
                operations, improve efficiency and achieve digital
                transformation through enterprise ERP solutions.
              </p>

            </div>

            <div className="grid gap-6">

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="text-cyan-400 text-sm mb-2">
                  DESIGNATION
                </p>

                <h3 className="text-2xl font-bold">
                  ERP Functional Consultant
                </h3>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="text-cyan-400 text-sm mb-2">
                  COMPANY
                </p>

                <h3 className="text-2xl font-bold">
                  ATS Synthetic (Pvt) Ltd
                </h3>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="text-cyan-400 text-sm mb-2">
                  LOCATION
                </p>

                <h3 className="text-2xl font-bold">
                  Lahore, Pakistan
                </h3>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="text-cyan-400 text-sm mb-2">
                  EXPERIENCE
                </p>

                <h3 className="text-2xl font-bold">
                  16+ Years
                </h3>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
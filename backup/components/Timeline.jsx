import { motion } from "framer-motion";

const timeline = [
  {
    year: "Present",
    title: "ERP Functional Consultant",
    company: "ATS Synthetic (Pvt) Ltd",
    description:
      "Leading ERP implementation, inventory management, HRMS, reporting systems and business process automation.",
  },
  {
    year: "16+ Years",
    title: "ERP & Business Solutions",
    company: "Professional Experience",
    description:
      "Extensive experience in ERP implementation, stock management, imports, reporting systems and enterprise digital transformation.",
  },
  {
    year: "500+ Reports",
    title: "Business Intelligence",
    company: "Reporting & Analytics",
    description:
      "Developed executive dashboards, SQL reports, KPIs and management reporting solutions.",
  },
];

export default function Timeline() {
  return (
    <section className="py-28 px-6">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-6xl font-black">
            Career Journey
          </h2>

        </div>

        <div className="relative">

          <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-cyan-500/30"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-16 mb-14"
            >

              <div
                className="
                absolute
                left-0
                top-2
                w-10
                h-10
                rounded-full
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                border-4
                border-slate-900
                "
              ></div>

              <div
                className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                hover:border-cyan-400
                transition-all
                duration-300
                "
              >

                <span className="text-cyan-400 font-semibold">
                  {item.year}
                </span>

                <h3 className="text-2xl font-bold mt-3">
                  {item.title}
                </h3>

                <p className="text-slate-400 mt-2">
                  {item.company}
                </p>

                <p className="text-slate-300 leading-8 mt-4">
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
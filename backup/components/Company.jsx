export default function Company() {
  return (
    <section className="py-28 px-6">

      <div className="max-w-7xl mx-auto">

        <div
          className="
          bg-white/5
          border
          border-white/10
          backdrop-blur-xl
          rounded-[40px]
          p-10
          md:p-16
          "
        >

          <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
            Current Organization
          </p>

          <h2 className="text-4xl md:text-6xl font-black">
            ATS Synthetic
            <span className="text-cyan-400"> (Pvt) Ltd</span>
          </h2>

          <p className="text-slate-300 text-lg mt-8 leading-9 max-w-4xl">
            Working as ERP Functional Consultant, responsible for ERP
            implementation, inventory management, HRMS solutions,
            import management, reporting systems, business analytics
            and process automation initiatives.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <div className="bg-black/20 rounded-3xl p-6">
              <h3 className="text-4xl font-black text-cyan-400">
                16+
              </h3>

              <p className="text-slate-400 mt-2">
                Years Experience
              </p>
            </div>

            <div className="bg-black/20 rounded-3xl p-6">
              <h3 className="text-4xl font-black text-cyan-400">
                50+
              </h3>

              <p className="text-slate-400 mt-2">
                Projects
              </p>
            </div>

            <div className="bg-black/20 rounded-3xl p-6">
              <h3 className="text-4xl font-black text-cyan-400">
                500+
              </h3>

              <p className="text-slate-400 mt-2">
                Reports
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
export default function Stats() {
  const stats = [
    { value: 16, suffix: "+", label: "Years Experience" },
    { value: 50, suffix: "+", label: "Projects Completed" },
    { value: 500, suffix: "+", label: "Reports Developed" },
    { value: 15, suffix: "+", label: "ERP Modules" },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              p-8
              text-center
              "
            >
              <h2 className="text-5xl font-black text-cyan-400">
                {item.value}
                {item.suffix}
              </h2>

              <p className="text-slate-400 mt-4">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
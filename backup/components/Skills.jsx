export default function Skills() {
  const skills = [
    { name: "ERP Implementation", value: 95 },
    { name: "Inventory Management", value: 92 },
    { name: "HRMS Solutions", value: 90 },
    { name: "Business Reporting", value: 98 },
    { name: "Import Management", value: 88 },
    { name: "SQL Reporting", value: 95 },
  ];

  return (
    <section
           id="skills"
           className="py-28 px-6"
      >

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-6xl font-black">
            Professional Skills
          </h2>

        </div>

        <div className="space-y-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              backdrop-blur-xl
              "
            >

              <div className="flex justify-between mb-3">

                <h3 className="font-semibold text-lg">
                  {skill.name}
                </h3>

                <span className="text-cyan-400">
                  {skill.value}%
                </span>

              </div>

              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

                <div
                  className="
                  h-full
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  rounded-full
                  "
                  style={{
                    width: `${skill.value}%`,
                  }}
                />

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
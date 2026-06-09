import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard-card p-6">

      <div className="flex justify-between items-center mb-6">

        <h3 className="text-2xl font-black">
          System Time
        </h3>

        <span className="text-green-400 text-sm">
          ● Online
        </span>

      </div>

      <div className="text-center">

        <h2
          className="
          text-5xl
          font-black
          text-cyan-400
          tracking-wider
          "
        >
          {time.toLocaleTimeString()}
        </h2>

        <p className="text-slate-400 mt-4 text-lg">
          {time.toLocaleDateString()}
        </p>

        <p className="text-slate-500 mt-2">
          {time.toLocaleDateString("en-US", {
            weekday: "long",
          })}
        </p>

      </div>

    </div>
  );
}

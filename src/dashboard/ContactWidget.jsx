import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";

export default function ContactWidget() {
  return (
    <div className="dashboard-card p-6">

      <div className="flex items-center justify-between mb-6">

        <h3 className="text-2xl font-black">
          Contact & Network
        </h3>

        <span className="text-cyan-400 text-sm">
          Available for Projects
        </span>

      </div>

      <div className="space-y-4">

        <div className="dashboard-card p-4 flex items-center gap-4">

          <FaEnvelope className="text-cyan-400 text-xl" />

          <div>
            <p className="text-slate-500 text-sm">
              Email
            </p>

            <p>
              tahirmoeen@atssynthetic.com.pk
            </p>
          </div>

        </div>

        <div className="dashboard-card p-4 flex items-center gap-4">

          <FaPhone className="text-green-400 text-xl" />

          <div>
            <p className="text-slate-500 text-sm">
              Phone
            </p>
            <a
  href="https://wa.me/923046346778"
  target="_blank"
  rel="noreferrer"
  className="
    inline-block
    px-4
    py-2
    rounded-xl
    bg-green-500/20
    text-green-400
    border
    border-green-500/30
    hover:bg-green-500/30
    transition-all
  "
>
  Open WhatsApp
          </a>
          </div>

        </div>

        <div className="dashboard-card p-4 flex items-center gap-4">

          <FaLinkedin className="text-blue-400 text-xl" />

          <div>
            <p className="text-slate-500 text-sm">
              LinkedIn
            </p>

           <a
  href="https://www.linkedin.com/in/tahir-ali-5323433a7/"
  target="_blank"
  rel="noreferrer"
  className="text-blue-400 hover:underline"
>
  View LinkedIn Profile
          </a>
          </div>

        </div>

        <div className="dashboard-card p-4 flex items-center gap-4">

          <FaGlobe className="text-purple-400 text-xl" />

          <div>
            <p className="text-slate-500 text-sm">
              Portfolio
            </p>

            <p>
              mtm-erp.vercel.app
            </p>
          </div>

        </div>

      </div>

      <button
        className="
        mt-6
        w-full
        py-3
        rounded-2xl
        bg-gradient-to-r
        from-cyan-500
        via-blue-500
        to-purple-500
        font-bold
        hover:opacity-90
        transition-all
        "
      >
        Contact Me
      </button>

    </div>
  );
}

import {
FaLinkedin,
FaWhatsapp,
FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
return ( <footer className="mt-20 border-t border-white/10">

  <div className="max-w-7xl mx-auto px-6 py-10">

    <div className="flex flex-col md:flex-row justify-between items-center gap-6">

      <div>

        <h3 className="text-2xl font-black">
          Muhammad Tahir Moeen
        </h3>

        <p className="text-slate-400 mt-2">
          ERP Functional Consultant
        </p>

      </div>

      <div className="flex gap-5 text-2xl">

        <a
          href="mailto:tahirmoeen@atssynthetic.com.pk"
          className="hover:text-cyan-400 transition"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://wa.me/923046346778"
          target="_blank"
          rel="noreferrer"
          className="hover:text-cyan-400 transition"
        >
          <FaWhatsapp />
        </a>

        <a
          href="#"
          className="hover:text-cyan-400 transition"
        >
          <FaLinkedin />
        </a>

      </div>

    </div>

    <div className="mt-8 pt-8 border-t border-white/10 text-center text-slate-500">

      © 2026 Muhammad Tahir Moeen • ATS Synthetic (Pvt) Ltd

    </div>

  </div>

</footer>

);
}

import {
FaEnvelope,
FaPhone,
FaLinkedin,
FaWhatsapp,
FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
return ( <section
   id="contact"
   className="py-32 px-6"
 > <div className="max-w-6xl mx-auto">

    <div className="text-center mb-16">

      <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
        Contact
      </p>

      <h2 className="text-4xl md:text-6xl font-black">
        Let's Work Together
      </h2>

    </div>

    <div className="glass-card rounded-[40px] p-8 md:p-12">

      <div className="grid md:grid-cols-2 gap-10">

        <div>

          <h3 className="text-3xl font-bold mb-6">
            Get In Touch
          </h3>

          <p className="text-slate-400 leading-8">
            Available for ERP implementation,
            reporting solutions, process automation,
            business analytics and consultancy projects.
          </p>

        </div>

        <div className="space-y-5">

          <div className="flex items-center gap-4">
            <FaEnvelope className="text-cyan-400 text-xl" />
            <span>
              tahirmoeen@atssynthetic.com.pk
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaPhone className="text-cyan-400 text-xl" />
            <span>
              +92 304 6346778
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaWhatsapp className="text-cyan-400 text-xl" />
            <span>
              WhatsApp Available
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaLinkedin className="text-cyan-400 text-xl" />
            <span>
              Tahir Ali
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-cyan-400 text-xl" />
            <span>
              Lahore, Pakistan
            </span>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>

);
}

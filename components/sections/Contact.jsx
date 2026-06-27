"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
      relative
      overflow-hidden
      py-24
      lg:py-32
      "
    >
      <Container>

        <SectionTitle
          badge="Contact"
          title="Let's Work Together"
          subtitle="Have a project or internship opportunity? Let's connect."
        />

        <div
          className="
          mt-16
          grid
          grid-cols-1
          gap-10
          lg:grid-cols-2
          lg:gap-12
          "
        >

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 lg:p-10"
          >

            <h3 className="mb-8 text-3xl font-bold">

              Contact Information

            </h3>

            <div className="space-y-8">

              <ContactItem
                icon={<Mail className="text-yellow-500" />}
                title="Email"
                value="deepapandey@example.com"
              />

              <ContactItem
                icon={<Phone className="text-yellow-500" />}
                title="Phone"
                value="+91 XXXXXXXXXX"
              />

              <ContactItem
                icon={<MapPin className="text-yellow-500" />}
                title="Location"
                value="Noida, India"
              />

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 lg:p-10 space-y-6"
          >

            <Input
              type="text"
              placeholder="Your Name"
            />

            <Input
              type="email"
              placeholder="Your Email"
            />

            <Input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows={6}
              placeholder="Message"
              className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-transparent
              px-5
              py-4
              outline-none
              resize-none
              transition-all
              duration-300
              focus:border-yellow-500
              "
            />

            <Button
              className="
              w-full
              md:w-auto
              "
            >
              <span className="flex items-center gap-2">

                <Send size={18} />

                Send Message

              </span>

            </Button>

          </motion.form>

        </div>

      </Container>
    </section>
  );
}

function ContactItem({ icon, title, value }) {
  return (
    <div className="flex items-start gap-5">

      <div
        className="
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-2xl
        border
        border-yellow-500/20
        bg-yellow-500/10
        "
      >
        {icon}
      </div>

      <div>

        <h4 className="font-semibold">

          {title}

        </h4>

        <p className="mt-1 text-gray-400">

          {value}

        </p>

      </div>

    </div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="
      w-full
      rounded-xl
      border
      border-white/10
      bg-transparent
      px-5
      py-4
      outline-none
      transition-all
      duration-300
      focus:border-yellow-500
      "
    />
  );
}
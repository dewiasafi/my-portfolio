"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { BiSend } from "react-icons/bi";
import {
  BsCheckCircleFill,
  BsExclamationCircleFill,
  BsStars,
} from "react-icons/bs";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiOutlineDocumentText } from "react-icons/hi2";
import Crosshair from "../components/crossHair";
import TechnicalOrb from "../components/technicalOrb";
import TornPaperEdge from "../components/tornPaperEdge";
import { getContact } from "@/lib/portfolio-data";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  resume: HiOutlineDocumentText,
};

export default function Contact() {
  const { socialLinks } = getContact();

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSending(true);
    setErrorMessage("");
    setSubmitted(false);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setErrorMessage(
        "The contact form is not configured yet. Please reach out through LinkedIn or GitHub instead.",
      );
      setIsSending(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `[Portfolio Message] ${formData.subject.trim()}`,
          message: formData.message.trim(),
          from_name: formData.name.trim(),
          botcheck: "",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to send your message. Please try again.",
        );
      }

      setSubmitted(true);
      setFormData(initialFormData);

      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="container-editorial section-padding relative overflow-hidden flex min-h-screen flex-col justify-center text-foreground"
    >
      {submitted && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border-2 border-butter bg-burgundy px-6 py-4 text-background shadow-2xl animate-bounce"
        >
          <BsCheckCircleFill className="h-6 w-6 shrink-0 text-butter" />

          <div>
            <h4 className="text-sm font-bold">Message Sent!</h4>

            <p className="text-xs text-background/80">
              Thank you for reaching out. I will get back to you shortly.
            </p>
          </div>
        </div>
      )}

      <div className="section-header">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />

          <p className="section-tag">SECTION V · DISPATCH & CORRESPONDENCE</p>
        </div>

        <span className="section-index">LET&apos;S CONNECT</span>
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between space-y-10 lg:col-span-5 lg:border-r lg:border-foreground/15 lg:pr-10 xl:pr-14">
          <div>
            <span className="badge-butter mb-6 inline-flex items-center gap-2 border border-foreground/20 shadow-xs">
              <BsStars className="h-3.5 w-3.5" />
              Let&apos;s Connect
            </span>

            <h2 id="contact-title" className="heading-2 max-w-lg">
              Have a project in mind?
              <span className="mt-1 block heading-accent">
                Let&apos;s build together.
              </span>
            </h2>

            <p className="body mt-6 max-w-lg text-foreground/85">
              I&apos;m always open to meaningful conversations about frontend development, 
              engineering challenges, and new opportunities to build impactful digital experiences.
            </p>
          </div>

          <div className="space-y-4 border-t border-foreground/30 pt-6">
            <p className="meta text-burgundy">Find me on · DIRECTORY</p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ id, label, href }) => {
                const Icon = iconMap[id] || HiOutlineDocumentText;

                return (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border border-foreground/30 bg-background px-4 py-2.5 text-xs font-semibold text-foreground transition-all duration-300 hover:border-foreground hover:bg-butter"
                  >
                    <Icon className="h-4 w-4 text-burgundy" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="relative mt-4 rounded-b-[2.5rem] bg-burgundy p-6 pt-10 text-background shadow-xl sm:p-8 sm:pt-12 md:p-10 md:pt-14 lg:col-span-7 lg:mt-0 lg:p-12 lg:pt-14">
          <TornPaperEdge />

          <div className="pointer-events-none absolute right-4 top-4 opacity-40">
            <Crosshair size={24} color="var(--color-rose)" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 opacity-35"
          >
            <TechnicalOrb size={260} blur={16} />
          </div>

          <div className="relative z-10">
            <h3 className="heading-3 text-background!">Send a Message</h3>

            <p className="mt-2 max-w-lg text-sm leading-relaxed text-background/80">
              Fill out the dispatch form below and your message will arrive
              directly in my inbox.
            </p>

            {errorMessage && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-4 flex items-start gap-3 rounded-lg border border-rose/35 bg-rose/10 px-4 py-3.5 text-background"
              >
                <BsExclamationCircleFill className="mt-0.5 h-4 w-4 shrink-0 text-rose" />

                <div className="space-y-1">
                  <p className="body font-semibold! text-background!">
                    Message could not be sent
                  </p>

                  <p className="body leading-relaxed! text-background/75!">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} aria-busy={isSending} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="label-form">
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-editorial"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="label-form">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-editorial"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="label-form">
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  maxLength={150}
                  placeholder="Web Application / Frontend Architecture / Inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-editorial"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="label-form">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  maxLength={5000}
                  placeholder="Write your project ideas, questions, or message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className="input-editorial resize-none"
                />
              </div>

              {/* Honeypot anti-spam field */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <button
                type="submit"
                disabled={isSending}
                className="btn-primary group w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{isSending ? "Sending..." : "Send Message"}</span>
                <BiSend className="ml-2.5 h-4 w-4 text-foreground transition-transform duration-200 group-hover:translate-x-0.5" />{" "}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

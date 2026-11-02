"use client";

import { useState } from "react";
import BlueprintGrid from "../components/blueprintGrid";
import TornPaperEdge from "../components/tornPaperEdge";

export default function Contact() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);

    try {
      // Hubungkan ke Formspree / API backend Anda di sini
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-background"
    >
      {/* Visual Sobekan Kertas di Perbatasan Atas */}
      <div className="relative z-20 -mb-1">
        <TornPaperEdge />
      </div>

      {/* BURGUNDY CONTACT PANEL */}
      <div className="relative bg-burgundy text-background">
        <div className="container-editorial relative overflow-hidden py-16 sm:py-20 lg:py-24">
          
          {/* Blueprint Grid Background */}
          <BlueprintGrid
            color="#E8C5C9"
            spacing={24}
            opacity={0.15}
            className="pointer-events-none absolute -right-12 top-0 h-full w-72 opacity-25 sm:right-0 sm:w-96 lg:right-[4%] lg:w-[480px]"
          />

          {/* Section Label */}
          <div className="relative z-10 mb-12 flex items-center gap-4 border-b border-background/20 pb-6">
            <span className="h-px w-8 bg-rose" />

            <p className="text-xs uppercase tracking-[0.2em] text-rose">
              Let&apos;s connect
            </p>

            <span className="ml-auto font-serif text-sm italic text-rose/80">
              05 / Contact
            </span>
          </div>

          {/* Main Grid Content */}
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            
            {/* Left Column: Headline, Bio & Social Profiles */}
            <div className="flex flex-col gap-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3.5 py-1 mb-6 text-[10px] uppercase tracking-[0.2em] text-rose">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for new opportunities
                </div>

                <h3 className="max-w-lg font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  I&apos;d love to
                  <span className="block italic text-butter">
                    hear from you.
                  </span>
                </h3>

                <p className="mt-6 text-sm text-rose/90 max-w-md leading-relaxed">
                  Whether you have a project in mind, want to collaborate, or just want to say hi, my inbox is always open.
                </p>
              </div>

              {/* Social Profiles & Resume Pindah ke Kiri */}
              <div className="border-t border-background/15 pt-6">
                <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-rose">
                  Social Profiles & Resume
                </p>
                
                <div className="grid grid-cols-3 gap-2.5 max-w-md">
                  <a
                    href="https://www.linkedin.com/in/dewiayusafit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-background/10 px-3.5 py-2.5 text-xs font-medium text-background transition-all duration-300 hover:bg-background/20"
                  >
                    <span>LinkedIn</span>
                    <span className="text-[10px] text-rose group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                  </a>

                  <a
                    href="https://github.com/dewiasafi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-background/10 px-3.5 py-2.5 text-xs font-medium text-background transition-all duration-300 hover:bg-background/20"
                  >
                    <span>GitHub</span>
                    <span className="text-[10px] text-rose group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                  </a>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-background/10 px-3.5 py-2.5 text-xs font-medium text-background transition-all duration-300 hover:bg-background/20"
                  >
                    <span>Resume</span>
                    <span className="text-[10px] text-rose group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form Box */}
            <div className="relative rounded-2xl border border-background/15 bg-background/5 p-6 sm:p-8 backdrop-blur-sm">
              
              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-butter/20 text-butter flex items-center justify-center text-xl mb-4">
                    ✓
                  </div>
                  <h4 className="font-serif text-2xl text-background mb-2">Message Sent!</h4>
                  <p className="text-sm text-rose/90 max-w-xs">
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs uppercase tracking-widest text-butter underline underline-offset-4 hover:text-background transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-rose">
                      Get in touch directly
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <input
                        required
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="w-full rounded-xl border border-background/20 bg-background/10 px-4 py-3 text-sm text-background placeholder:text-rose/50 focus:border-butter focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        className="w-full rounded-xl border border-background/20 bg-background/10 px-4 py-3 text-sm text-background placeholder:text-rose/50 focus:border-butter focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <textarea
                        required
                        rows={4}
                        name="message"
                        placeholder="Your Message..."
                        className="w-full resize-none rounded-xl border border-background/20 bg-background/10 px-4 py-3 text-sm text-background placeholder:text-rose/50 focus:border-butter focus:outline-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={pending}
                      className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-butter py-3.5 text-xs font-semibold uppercase tracking-widest text-burgundy transition-all duration-300 hover:bg-background hover:text-burgundy disabled:opacity-50 shadow-sm"
                    >
                      {pending ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <span className="text-sm">↗</span>
                        </>
                      )}
                    </button>
                  </form>

                </div>
              )}

            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
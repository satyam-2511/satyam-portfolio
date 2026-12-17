"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { SiteSettings } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface ContactSheetFormProps {
  settings: SiteSettings;
  seamless?: boolean;
}

export function ContactSheetForm({
  settings,
  seamless = false,
}: ContactSheetFormProps) {
  const { playClick, playPeel } = useTactileAudio();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [roleOrPhone, setRoleOrPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");
    playClick(500);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          roleOrPhone: roleOrPhone.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Unable to send message right now.");
      }
      playPeel();
      setStatus("success");
      setName("");
      setCompany("");
      setRoleOrPhone("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please email directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className={
        seamless
          ? "relative z-[28] w-full text-[#013900] pt-[4vw] max-[743px]:pt-[8vw] pb-[calc(8vw+var(--curve-depth))] max-[743px]:pb-[calc(14vw+var(--curve-depth))]"
          : "relative w-full min-h-[100svh] bg-[#B6FE00] text-[#013900] pt-[calc(var(--masthead)+3vw)] max-[743px]:pt-[28vw] pb-[calc(8vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[5vw] paper-grain overflow-x-clip"
      }
      aria-label="Contact Satyam"
    >
      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <TagChip bg="#013900" ink="#B6FE00" tiltDeg={-1.8}>
          GET IN TOUCH
        </TagChip>

        <div className="mt-[1.2vw] max-[743px]:mt-[4vw]">
          <WarpedText
            as={seamless ? "h2" : "h1"}
            lines={["LET'S STICK", "TOGETHER"]}
            arcDrop="1.4vw"
            arcTilt="6deg"
            lineGap="0.04em"
            className="text-[12vw] max-[743px]:text-[16.5vw] leading-[0.82] text-[#013900]"
          />
        </div>
      </div>

      {/* Perforated Cream Notebook Sheet + Tilted Yellow Sticky Note */}
      <div className="relative z-20 max-w-[1100px] mx-auto mt-[3.5vw] max-[743px]:mt-[10vw]">
        {/* Tilted Yellow Sticky Note pinned top-right */}
        <div className="md:absolute md:-top-[7.8vw] md:-right-[4vw] w-[26vw] max-[743px]:w-full max-[743px]:mb-[7vw] bg-[#F9D82C] text-[#5B3602] p-[2vw] max-[743px]:p-[6vw] rotate-[-4deg] max-[743px]:rotate-[-1.5deg] shadow-[0.5vw_0.8vw_0_rgba(0,0,0,0.22)] z-30">
          <div className="w-[10vw] max-[743px]:w-[32vw] mx-auto -mt-[3.2vw] max-[743px]:-mt-[9vw] mb-[0.9vw]">
            <TapeStrip variant="masking" />
          </div>

          <div className="space-y-[1.05vw] max-[743px]:space-y-[4vw]">
            <div>
              <TagChip bg="#754402" ink="#F9D82C">
                EMAIL
              </TagChip>
              <a
                href={`mailto:${settings.email}`}
                className="mt-1.5 block font-heading font-extrabold uppercase text-[1.6vw] max-[1279px]:text-[max(15px,1.6vw)] max-[743px]:text-[5.5vw] text-[#4C2C00] border-b border-dashed border-[#4C2C00]/40 pb-1 no-underline hover:opacity-80"
              >
                {settings.email}
              </a>
            </div>

            {settings.phone && (
              <div>
                <TagChip bg="#754402" ink="#F9D82C">
                  PHONE
                </TagChip>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="mt-1.5 block font-heading font-extrabold uppercase text-[1.6vw] max-[1279px]:text-[max(15px,1.6vw)] max-[743px]:text-[5.5vw] text-[#4C2C00] border-b border-dashed border-[#4C2C00]/40 pb-1 no-underline hover:opacity-80"
                >
                  {settings.phone}
                </a>
              </div>
            )}

            <div>
              <TagChip bg="#754402" ink="#F9D82C">
                LOCATION
              </TagChip>
              <p className="mt-1.5 font-heading font-extrabold uppercase text-[1.45vw] max-[1279px]:text-[max(14px,1.45vw)] max-[743px]:text-[4.8vw] text-[#4C2C00] border-b border-dashed border-[#4C2C00]/40 pb-1">
                {settings.location}
              </p>
            </div>
          </div>
        </div>

        {/* Cream Perforated Sheet */}
        <div className="bg-[#FDFBE8] text-[#0D470C] rounded-[3.2vw] max-[743px]:rounded-[6.5vw] px-[6.5vw] max-[743px]:px-[6.5vw] pt-[5.5vw] max-[743px]:pt-[10vw] pb-[6vw] max-[743px]:pb-[10vw] relative shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.2)]">
          {/* Top Perforation Dots */}
          <div
            aria-hidden="true"
            className="absolute top-[1vw] max-[743px]:top-[2.6vw] left-[2vw] right-[2vw] h-[0.55vw] max-[743px]:h-[1.5vw]"
            style={{
              backgroundImage:
                "radial-gradient(circle closest-side, #BDF400 96%, transparent)",
              backgroundRepeat: "repeat-x",
              backgroundSize: "1.32vw 100%",
            }}
          />

          <h2 className="font-heading font-extrabold uppercase text-[2.6vw] max-[1279px]:text-[max(24px,2.6vw)] max-[743px]:text-[8.5vw] leading-[0.9] tracking-[-0.02em] mb-[2.4vw] max-[743px]:mb-[6vw]">
            DROP ME A
            <br />
            MESSAGE
          </h2>

          {status === "success" ? (
            <div
              role="status"
              className="bg-[#B6FE00]/35 border-2 border-[#013900] rounded-[2vw] max-[743px]:rounded-[5vw] p-[3vw] max-[743px]:p-[6vw] flex flex-col items-start gap-3"
            >
              <div className="flex items-center gap-2 text-[#013900] font-heading font-extrabold uppercase text-[2.2vw] max-[743px]:text-[6.5vw]">
                <Check className="w-6 h-6 stroke-[3]" />
                <span>Message Received</span>
              </div>
              <p className="font-body font-medium text-[1.15vw] max-[1279px]:text-[max(15px,1.15vw)] max-[743px]:text-[4vw] text-[#0D470C]">
                Thanks for reaching out! Satyam typically responds within 1–2 business days.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 px-5 py-2.5 rounded-full bg-[#013900] text-[#B6FE00] font-heading font-extrabold uppercase text-sm tracking-wide hover:opacity-90"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex max-[743px]:flex-col items-stretch gap-[2.5vw] max-[743px]:gap-[4vw]" noValidate>
              <div className="flex-1 grid grid-cols-2 max-[743px]:grid-cols-1 gap-[1.15vw] max-[743px]:gap-[3.2vw]">
                <label className="block">
                  <span className="sr-only">Your Name</span>
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="NAME *"
                    className="w-full h-[5.6vw] max-[1279px]:h-[56px] max-[743px]:h-[52px] bg-[#EBE4C6] text-[#7B5406] placeholder:text-[#7B5406]/55 placeholder:font-heading placeholder:font-bold rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.6vw] max-[743px]:px-4 font-body font-semibold text-[max(16px,1.1vw)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Company or Studio</span>
                  <input
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="COMPANY / TEAM"
                    className="w-full h-[5.6vw] max-[1279px]:h-[56px] max-[743px]:h-[52px] bg-[#EBE4C6] text-[#7B5406] placeholder:text-[#7B5406]/55 placeholder:font-heading placeholder:font-bold rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.6vw] max-[743px]:px-4 font-body font-semibold text-[max(16px,1.1vw)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Project Scope or Phone</span>
                  <input
                    name="roleOrPhone"
                    type="text"
                    value={roleOrPhone}
                    onChange={(e) => setRoleOrPhone(e.target.value)}
                    placeholder="PROJECT TYPE / TIMELINE"
                    className="w-full h-[5.6vw] max-[1279px]:h-[56px] max-[743px]:h-[52px] bg-[#EBE4C6] text-[#7B5406] placeholder:text-[#7B5406]/55 placeholder:font-heading placeholder:font-bold rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.6vw] max-[743px]:px-4 font-body font-semibold text-[max(16px,1.1vw)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
                  />
                </label>

                <label className="block">
                  <span className="sr-only">Email Address</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="EMAIL *"
                    className="w-full h-[5.6vw] max-[1279px]:h-[56px] max-[743px]:h-[52px] bg-[#EBE4C6] text-[#7B5406] placeholder:text-[#7B5406]/55 placeholder:font-heading placeholder:font-bold rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.6vw] max-[743px]:px-4 font-body font-semibold text-[max(16px,1.1vw)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
                  />
                </label>

                <label className="block col-span-2 max-[743px]:col-span-1">
                  <span className="sr-only">Message</span>
                  <textarea
                    name="message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="TELL ME ABOUT YOUR PRODUCT OR IDEA *"
                    className="w-full h-[10.8vw] max-[1279px]:h-[130px] bg-[#EBE4C6] text-[#7B5406] placeholder:text-[#7B5406]/55 placeholder:font-heading placeholder:font-bold rounded-[1.5vw] max-[743px]:rounded-[3.5vw] p-[1.6vw] max-[743px]:p-4 font-body font-semibold text-[max(16px,1.1vw)] resize-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
                  />
                </label>

                {status === "error" && (
                  <p
                    role="alert"
                    className="col-span-2 max-[743px]:col-span-1 text-[#A82712] font-body font-bold text-sm"
                  >
                    {errorMsg}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-[15vw] max-[1279px]:w-[160px] max-[743px]:w-full max-[743px]:h-[58px] shrink-0 bg-[#B6FE00] text-[#013900] hover:bg-[#013900] hover:text-[#B6FE00] transition-colors duration-300 rounded-[2.8vw] max-[743px]:rounded-[7vw] font-heading font-extrabold uppercase text-[2vw] max-[1279px]:text-[22px] flex items-center justify-center gap-2 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013900]"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>SENDING</span>
                  </>
                ) : (
                  <span>SEND</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

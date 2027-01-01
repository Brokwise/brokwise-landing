"use client";

import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import type { ProfileDetail } from "@/lib/directory/types";
import EnquiryModal from "./EnquiryModal";

/**
 * Inline "Interested in this area?" card that sits in the light About band.
 *
 * The textarea is a low-friction entry point: whatever the visitor types here is
 * carried into the full enquiry form (name / phone / area) when they hit Contact
 * Now, so the modal opens pre-filled rather than starting cold.
 */
export default function EnquiryPanel({ profile }: { profile: ProfileDetail }) {
  const [message, setMessage] = useState("");
  const firstName = profile.displayName.trim().split(/\s+/)[0] || "them";

  return (
    <div
      id="enquire"
      className="v2-bento scroll-mt-28 p-6 md:p-8"
    >
      <h3 className="font-display text-2xl font-normal leading-tight tracking-tight text-v2-ink">
        Interested in this area?
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-v2-ink/60">
        Send {profile.displayName} a message about what you&apos;re looking for.
        They&apos;ll get it instantly and reach out to you.
      </p>

      <label htmlFor="enquiry-message" className="mt-6 block text-sm text-v2-ink/70">
        Message
      </label>
      <textarea
        id="enquiry-message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        placeholder={`Tell ${firstName} about your property requirements...`}
        className="mt-2 w-full resize-none rounded-xl border border-v2-ink/10 bg-[#f3f3f4] px-4 py-3 text-[15px] text-v2-ink outline-none transition placeholder:text-v2-ink/35 focus:border-v2-gold-2 focus:bg-white"
      />

      <EnquiryModal
        profile={profile}
        initialMessage={message}
        renderTrigger={(open) => (
          <button
            type="button"
            onClick={open}
            className="v2-btn v2-btn-gold mt-4 inline-flex w-full items-center justify-center gap-2 py-3 text-[15px] font-medium"
          >
            <Mail className="h-4 w-4" /> Contact
          </button>
        )}
      />

      <p className="mt-4 flex items-start gap-2 text-xs leading-snug text-v2-ink/55">
        <Lock className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-600" />
        We never share their contact details. Your enquiry is delivered privately,
        inside the Brokwise professional portal.
      </p>
    </div>
  );
}

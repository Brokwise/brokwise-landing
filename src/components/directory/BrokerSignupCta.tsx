import Link from "next/link";
import { REGISTER_URL } from "@/components/v2/content";
import Aurora from "@/components/v2/Aurora";

export default function BrokerSignupCta() {
  return (
    <section className="relative overflow-hidden bg-paper px-6 py-20 text-center md:py-28">
      <Aurora variant="beam" />
      <div className="relative mx-auto max-w-2xl">
        <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-white md:text-5xl">
          Are you a broker or agency?
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-base text-white/60">
          Join Brokwise to get listed in this directory, build a verified
          profile and start receiving qualified enquiries.
        </p>
        <Link
          href={REGISTER_URL}
          className="v2-btn v2-btn-gold mt-8 inline-flex items-center justify-center px-8 py-3.5 text-base font-medium"
        >
          Join Brokwise
        </Link>
      </div>
    </section>
  );
}

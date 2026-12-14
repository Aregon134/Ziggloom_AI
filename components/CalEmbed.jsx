import agency from "@/content/Agency.json";
export function CalEmbed() {
  return (
    <div className="bg-ink-950">
      <p className="my-4">
        Tell us about your project and include your time zone and two times that
        work for you.
      </p>
      <a
        className="zg-pill"
        href={`mailto:${agency.email}?subject=Ziggloom%20project%20call`}
      >
        Request a time by email
      </a>
      <p className="mt-6 text-base">
        You can also email{" "}
        <a href={`mailto:${agency.email}`} className="underline">
          {agency.email}
        </a>{" "}
        directly. We’ll confirm the time by email.
      </p>
    </div>
  );
}

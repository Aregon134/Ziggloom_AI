import agency from "@/content/Agency.json";
export const metadata = { title: "Privacy policy | Ziggloom" };
export default function Policy() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-5xl">Privacy policy</h1>
      <p className="my-8">
        The enquiry form opens a draft in your email app. Ziggloom receives your
        information when you send it. We use that information to discuss the
        requested work. Hosting providers may process technical connection data
        to deliver the site. Contact{" "}
        <a className="underline" href={`mailto:${agency.email}`}>
          {agency.email}
        </a>{" "}
        about your enquiry or data.
      </p>
      <a href="/">Back to Ziggloom</a>
    </main>
  );
}

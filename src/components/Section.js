// Shared section wrapper.
// number: "01", "02"... shown small next to the section label
// align:  "center" centers the header
// standalone: true when the section is the whole page (/about, /projects...):
//             the title becomes the page's <h1> and there is room for the navbar
export default function Section({ id, number, eyebrow, title, description, align, standalone, children }) {
  const centered = align === "center";
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id={id}
      className={`relative scroll-mt-16 overflow-hidden ${
        standalone ? "pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14" : "py-10 sm:py-12 lg:py-14"
      }`}
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
          <p
            className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent ${
              centered ? "justify-center" : ""
            }`}
          >
            {number && !standalone && <span className="tabular-nums text-faint">{number}</span>}
            <span data-reveal="draw-x" className="block h-px w-10 bg-accent" aria-hidden="true" />
            <span data-reveal="up">{eyebrow}</span>
          </p>
          <Heading
            data-reveal="up"
            style={{ "--d": "100ms" }}
            className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
          >
            {title}
          </Heading>
          {description && (
            <p data-reveal="up" style={{ "--d": "180ms" }} className="mt-3 text-base text-muted sm:text-lg">
              {description}
            </p>
          )}
        </div>
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}

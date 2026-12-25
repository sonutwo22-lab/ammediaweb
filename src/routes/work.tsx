import { createFileRoute } from "@tanstack/react-router";

import { WorkLedger } from "@/site/work-ledger";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our work: brand, web and content demonstrations | AM Media and Web" },
      {
        name: "description",
        content:
          "Selected studio demonstrations across brand identity, packaging, editorial websites and video post production.",
      },
      { property: "og:title", content: "Our work | AM Media and Web" },
      {
        property: "og:description",
        content:
          "Studio demonstrations across brand identity, packaging, editorial websites and video post production.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <main>
      <section className="section section--ink" style={{ paddingTop: "clamp(7rem, 11vw, 10rem)" }}>
        <div className="wrap">
          <p className="mono" style={{ opacity: 0.6, marginBottom: "1.2rem" }}>
            Four demonstration projects. One studio.
          </p>
          <WorkLedger heading="The work, in its own words" showFilters />
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap">
          <h2 className="display-l" style={{ maxWidth: "20ch" }}>
            How a project moves
          </h2>
          <div className="svc-cats">
            <div className="cat">
              <h3>One brief</h3>
              <ul>
                <li>What you are making</li>
                <li>Who has to notice it</li>
                <li>What success looks like</li>
              </ul>
            </div>
            <div className="cat">
              <h3>Two or three routes</h3>
              <ul>
                <li>Distinct directions, argued plainly</li>
                <li>Shown in context, not on a grid</li>
                <li>One route chosen together</li>
              </ul>
            </div>
            <div className="cat">
              <h3>One production</h3>
              <ul>
                <li>Design and build in the same room</li>
                <li>Print and screen checked together</li>
                <li>Files organised for whoever is next</li>
              </ul>
            </div>
            <div className="cat">
              <h3>After delivery</h3>
              <ul>
                <li>Templates you can run yourself</li>
                <li>Support on the parts that matter</li>
                <li>New pieces in the same system</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

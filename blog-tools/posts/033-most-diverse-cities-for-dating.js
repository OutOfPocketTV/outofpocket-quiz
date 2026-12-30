// Published 2026-12-30. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "most-diverse-cities-for-dating",
  date: "2026-12-30",
  build({ run, runPlace, W, table, cta }) {
    const M = W.QuizUSMetros;
    const GROUPS = ["white", "black", "asian", "hispanic"];
    const LABEL = { white: "White", black: "Black", asian: "Asian", hispanic: "Hispanic" };

    // Share of adults in each group: the average of the men's and women's
    // results, so it describes all adults.
    const shares = (go) => GROUPS.map((g) => (go({ selectedRaces: [g] }).pct + go({ targetSex: "women", selectedRaces: [g] }).pct) / 200);
    // Chance that two adults picked at random are from different groups,
    // counting only these four groups (rescaled to add up to 100%).
    const diversity = (s) => {
      const total = s.reduce((a, b) => a + b, 0);
      return 100 * (1 - s.reduce((a, b) => a + (b / total) ** 2, 0));
    };
    const shortName = (name) => name.split(/[-,]/)[0];
    const p0 = (x) => `${Math.round(x)}%`;
    const p0s = (x) => `${Math.round(100 * x)}%`;

    const metros = Object.keys(M.METROS).map((code) => {
      const s = shares((f) => runPlace(code, f));
      const top = s.indexOf(Math.max(...s));
      return { code, name: shortName(M.getMetroMeta(code).name), s, d: diversity(s), top: GROUPS[top], topShare: s[top] };
    });
    const sorted = [...metros].sort((a, b) => b.d - a.d || a.name.localeCompare(b.name));
    const us = diversity(shares(run));

    // Ranked on the whole-number figure shown, so metros that look level share a rank.
    const key = (m) => Math.round(m.d);
    const rankOf = (m) => {
      const rank = 1 + sorted.filter((o) => key(o) > key(m)).length;
      return sorted.filter((o) => key(o) === key(m)).length > 1 ? `${rank}=` : `${rank}`;
    };
    const rows = sorted.map((m) => [rankOf(m), m.name, p0(m.d), ...m.s.map(p0s)]);
    rows.push(["", "<strong>United States</strong>", p0(us), ...shares(run).map(p0s)]);

    const first = sorted[0];
    const runnersUp = sorted.filter((m) => rankOf(m) === "2=");
    const last = sorted[sorted.length - 1];
    if (first.code !== "HOU" || runnersUp.map((m) => m.code).sort().join() !== "NYC,SFO,WDC" || last.code !== "PIT") {
      throw new Error("top or bottom metros changed; rewrite the lede");
    }
    const noMajority = sorted.filter((m) => m.topShare < 0.5);
    const notWhiteLargest = sorted.filter((m) => m.top !== "white");
    const by = (c) => metros.find((m) => m.code === c);
    const [sfo, sjc, atl, wdc] = ["SFO", "SJC", "ATL", "WDC"].map(by);

    return {
      title: "The Most Diverse U.S. Cities for Dating, Ranked by the Numbers | Out Of Pocket TV",
      description: `Houston is the most diverse big U.S. metro, with New York, San Francisco and D.C. close behind. All 40 of the largest metros ranked by their racial mix.`,
      h1: "The most diverse U.S. cities for dating",
      summary: "Houston is the most racially and ethnically diverse big U.S. metro area, with New York, San Francisco and Washington, D.C. a point behind. All 40 ranked.",
      body: `      <p class="content-lede">Houston is the <strong>most diverse big U.S. metro area</strong>: two adults picked at random there have a <strong>${p0(first.d)}</strong> chance of being from different racial or ethnic groups, against ${p0(us)} for the U.S. as a whole. New York, San Francisco and Washington, D.C. are a point behind, at ${p0(runnersUp[0].d)}. Pittsburgh is the least diverse of the 40 largest metros, at ${p0(last.d)}.</p>

      <p>For dating, a more diverse metro means more of every group, rather than one group making up most of the pool. That matters most if you&rsquo;re open to anyone, and it matters if you&rsquo;re looking for someone from a group that&rsquo;s small where you live. This is a measure of mix, not a ranking of better or worse places.</p>

      <h2>The 40 largest metros, ranked</h2>
      <p>The chance two adults are from different groups, and each group&rsquo;s share of adults, most diverse first:</p>
      ${table(["Rank", "Metro", "Chance two differ", "White", "Black", "Asian", "Hispanic"], rows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>The top four get there in different ways.</strong> Houston&rsquo;s largest groups are Hispanic and White adults, at close to the same size. New York has four sizable groups. San Francisco has the biggest Asian share in the top ten after San Jose, at ${p0s(sfo.s[2])}. Washington has the biggest Black share in the top ten, at ${p0s(wdc.s[1])}.</li>
        <li><strong>No group is a majority in ${noMajority.length} of the 40 metros.</strong> That includes all of the top ten.</li>
        <li><strong>White adults aren&rsquo;t the largest group everywhere.</strong> In ${notWhiteLargest.length} metros another group is bigger: ${notWhiteLargest.map((m) => `${m.name} (${LABEL[m.top]}, ${p0s(m.topShare)})`).join(", ")}.</li>
        <li><strong>Atlanta has the largest Black share</strong> of the 40 metros, at ${p0s(atl.s[1])}, and San Jose the largest Asian share, at ${p0s(sjc.s[2])}.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Race and ethnicity shares come from the Census Bureau&rsquo;s figures for each metropolitan statistical area, which covers the whole metro area, not just the city limits. The calculator covers four groups: White (not Hispanic), Black, Asian and Hispanic of any race. Multiracial, Native American and other adults aren&rsquo;t in its race filter, and the Black and Asian figures include some Hispanic people, so the &ldquo;chance two differ&rdquo; figure counts only the four groups, rescaled to add up to 100%. These shares cover all adults, not only single ones. Place figures are rough, but race is published for every metro, which is why it can be ranked. For how much each group&rsquo;s share changes the pool, see <a href="/blog/dating-within-your-race.html">dating within your race</a>.</p>
${cta("Pick your city and see how big your pool is.")}`,
    };
  },
};

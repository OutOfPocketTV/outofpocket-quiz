// Published 2026-12-23. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "what-makes-a-man-top-1-percent",
  date: "2026-12-23",
  build({ run, pct, count, cell, ht, table, cta }) {
    const base = { ageLo: 25, ageHi: 35, excludeMarried: true };
    const money = (n) => (n ? `$${n.toLocaleString("en-US")}+` : "Any income");

    // Five combinations that each land close to 1 man in 100.
    const combos = [[72, 125000], [73, 100000], [71, 150000], [68, 200000], [74, 75000]].map(([h, i]) => {
      const r = run({ ...base, minHeight: h, minIncome: i });
      return { h, i, r };
    });
    const comboRows = combos.map(({ h, i, r }) => [`${ht(h)} or taller`, money(i), cell(r), count(r.matchingCount)]);

    // The grid: height down the side, income across the top.
    const HEIGHTS = [0, 70, 72, 74];
    const INCOMES = [0, 75000, 100000, 150000, 200000];
    const gridRows = HEIGHTS.map((h) => [h ? `${ht(h)}+` : "Any height", ...INCOMES.map((i) => pct(run({ ...base, minHeight: h, minIncome: i }).pct))]);

    const lead = combos[0].r;
    const noKids = run({ ...base, minHeight: 72, minIncome: 125000, excludeKids: true });
    const allMen = run({ ageLo: 25, ageHi: 35 });

    return {
      title: "What Makes a Man Top 1%? Height and Income Combinations That Make 1 in 100 | Out Of Pocket TV",
      description: `For an unmarried man aged 25 to 35, being 6\u20320\u2033 and earning $125,000 makes him about 1 in 100 of men his age. Five ways to be top 1%, and the grid.`,
      h1: "What makes a man top 1%?",
      summary: "Being 6\u20320\u2033 and earning $125,000 makes an unmarried man aged 25 to 35 about 1 in 100. Five combinations that do it, and the full grid.",
      body: `      <p class="content-lede">For an unmarried man aged 25 to 35, being 6&prime;0&Prime; or taller and earning $125,000 or more puts him in about the <strong>top 1%</strong> of men his age: ${pct(lead.pct)}, roughly <strong>${count(lead.matchingCount)}</strong> men in the U.S. There are several other ways to get there, and they trade height for income at a surprisingly steady rate.</p>

      <p>&ldquo;Top 1%&rdquo; here means rare, not better: these are the combinations of standards that only about 1 man in 100 meets. It&rsquo;s the share of all ${count(allMen.matchingCount)} men aged 25 to 35, married or not.</p>

      <h2>Five ways to be 1 in 100</h2>
      <p>Unmarried men aged 25 to 35 who meet each combination, as a share of all men that age:</p>
      ${table(["Height", "Income", "Share of men 25&ndash;35", "Men"], comboRows)}

      <h2>The full grid</h2>
      <p>Share of all men aged 25 to 35 who are unmarried and meet each height and income minimum:</p>
      ${table(["", ...INCOMES.map(money)], gridRows)}
      <p>Read across a row to see what a higher income bar does, and down a column for height. From 6&prime;0&Prime; and $100,000 (${pct(run({ ...base, minHeight: 72, minIncome: 100000 }).pct)}), adding two inches takes it to ${pct(run({ ...base, minHeight: 74, minIncome: 100000 }).pct)}, while adding $50,000 takes it to ${pct(run({ ...base, minHeight: 72, minIncome: 150000 }).pct)}. At that point, height is the harsher of the two.</p>

      <h2>What stands out</h2>
      <ul>
        <li><strong>Around 6 feet, an inch is worth about $25,000.</strong> 6&prime;1&Prime; with $100,000, 6&prime;0&Prime; with $125,000 and 5&prime;11&Prime; with $150,000 all land close to 1 in 100. Each inch you take off the height minimum can be made up by adding about $25,000 to the income one.</li>
        <li><strong>Income can nearly do it alone.</strong> At $200,000 with no height minimum it&rsquo;s 1.6% of men that age; add a 5&prime;8&Prime; minimum and it&rsquo;s about 1 in 100.</li>
        <li><strong>So can height, nearly.</strong> 6&prime;2&Prime; with only $75,000 lands just under 1%.</li>
        <li><strong>Add &ldquo;no kids&rdquo; and the 1% gets smaller.</strong> 6&prime;0&Prime;, $125,000, unmarried and never had a child comes to ${pct(noKids.pct)}, about ${count(noKids.matchingCount)} men.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Age, income and marital status are counted together from the Census Bureau&rsquo;s Current Population Survey (March 2025). Height comes from the CDC&rsquo;s measured health survey (NHANES 2021&ndash;2023) for each age group and is applied on top as if unrelated to income; taller men do earn slightly more on average, so the true shares are probably a little higher. Income is personal income before tax. &ldquo;Not married&rdquo; includes divorced, widowed and separated men, and isn&rsquo;t the same as single. See <a href="/blog/6-foot-6-figures.html">6 foot, 6 figures</a> for the most famous combination by age.</p>
${cta("Find out how rare your own list is.")}`,
    };
  },
};

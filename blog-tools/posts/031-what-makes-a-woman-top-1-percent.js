// Published 2026-12-25. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "what-makes-a-woman-top-1-percent",
  date: "2026-12-25",
  build({ run, pct, count, cell, ht, table, NOT_OBESE, cta }) {
    const base = { targetSex: "women", ageLo: 25, ageHi: 35, excludeMarried: true };
    const money = (n) => (n ? `$${n.toLocaleString("en-US")}+` : "Any income");

    // Five combinations that each land close to 1 woman in 100.
    const COMBOS = [
      { h: 68, i: 50000, notObese: true, noKids: false },
      { h: 67, i: 75000, notObese: true, noKids: false },
      { h: 66, i: 75000, notObese: true, noKids: true },
      { h: 64, i: 150000, notObese: false, noKids: false },
      { h: 69, i: 0, notObese: true, noKids: true },
    ];
    const combos = COMBOS.map((c) => ({
      ...c,
      r: run({
        ...base,
        minHeight: c.h,
        minIncome: c.i,
        ...(c.notObese ? { selectedBodyTypes: NOT_OBESE } : {}),
        ...(c.noKids ? { excludeKids: true } : {}),
      }),
    }));
    const yes = (b) => (b ? "Yes" : "&ndash;");
    const comboRows = combos.map((c) => [`${ht(c.h)}+`, money(c.i), yes(c.notObese), yes(c.noKids), cell(c.r), count(c.r.matchingCount)]);

    // The grid: height down the side, income across the top, not obese throughout.
    const HEIGHTS = [0, 66, 67, 68, 69];
    const INCOMES = [0, 50000, 75000, 100000, 150000];
    const g = (h, i) => run({ ...base, minHeight: h, minIncome: i, selectedBodyTypes: NOT_OBESE });
    const gridRows = HEIGHTS.map((h) => [h ? `${ht(h)}+` : "Any height", ...INCOMES.map((i) => pct(g(h, i).pct))]);

    const lead = combos[0].r;
    const allWomen = run({ targetSex: "women", ageLo: 25, ageHi: 35 });
    const unmarried = run(base);
    const unmarriedNotObese = run({ ...base, selectedBodyTypes: NOT_OBESE });
    const incomeOnly = run({ ...base, minIncome: 150000 });
    // The man's version, for comparison: 6'0" and $125,000.
    const man = run({ ageLo: 25, ageHi: 35, excludeMarried: true, minHeight: 72, minIncome: 125000 });

    return {
      title: "What Makes a Woman Top 1%? The Combinations Only 1 in 100 Women Meet | Out Of Pocket TV",
      description: `An unmarried woman aged 25 to 35 who is 5\u20328\u2033+, earns $50,000+ and isn\u2019t obese is about 1 in 100 women her age. Five ways to be top 1%.`,
      h1: "What makes a woman top 1%?",
      summary: "Being 5\u20328\u2033 or taller, earning $50,000 and not obese makes an unmarried woman aged 25 to 35 about 1 in 100. Five combinations that do it, and the grid.",
      body: `      <p class="content-lede">For an unmarried woman aged 25 to 35, being 5&prime;8&Prime; or taller, earning $50,000 or more and not obese puts her in about the <strong>top 1%</strong> of women her age: ${pct(lead.pct)}, roughly <strong>${count(lead.matchingCount)}</strong> women in the U.S. There are several other ways to get there, and near the top, an inch of height does about as much as $25,000 of income.</p>

      <p>&ldquo;Top 1%&rdquo; here means rare, not better: these are combinations of standards that only about 1 woman in 100 meets. It&rsquo;s the share of all ${count(allWomen.matchingCount)} women aged 25 to 35, married or not. It&rsquo;s the companion to <a href="/blog/what-makes-a-man-top-1-percent.html">what makes a man top 1%</a>.</p>

      <h2>Five ways to be 1 in 100</h2>
      <p>Unmarried women aged 25 to 35 who meet each combination, as a share of all women that age:</p>
      ${table(["Height", "Income", "Not obese", "No kids", "Share of women 25&ndash;35", "Women"], comboRows)}

      <h2>The full grid</h2>
      <p>Share of all women aged 25 to 35 who are unmarried, not obese and meet each height and income minimum:</p>
      ${table(["", ...INCOMES.map(money)], gridRows)}
      <p>Read down a column for height and across a row for income. Starting from 5&prime;6&Prime; and $50,000 (${pct(g(66, 50000).pct)}), adding two inches takes it to ${pct(g(68, 50000).pct)}, while doubling the income to $100,000 takes it to ${pct(g(66, 100000).pct)}. Two inches does about as much as an extra $50,000.</p>

      <h2>What stands out</h2>
      <ul>
        <li><strong>Height narrows the pool fast.</strong> Each inch above 5&prime;6&Prime; roughly halves the pool. With no income or kids minimum, 5&prime;9&Prime; and not obese is already ${pct(g(69, 0).pct)}.</li>
        <li><strong>The income bar for 1% is far lower than for men.</strong> A man needs about 6&prime;0&Prime; and $125,000 to be 1 in 100 (${pct(man.pct)} of men 25 to 35). A woman gets there at 5&prime;8&Prime; and $50,000, plus not obese.</li>
        <li><strong>Not obese cuts the pool by more than a third.</strong> ${pct(unmarried.pct)} of women 25 to 35 are unmarried; ${pct(unmarriedNotObese.pct)} are unmarried and not obese.</li>
        <li><strong>Income can do it with modest height.</strong> $150,000 or more alone comes to ${pct(incomeOnly.pct)}; add a 5&prime;4&Prime; minimum and it&rsquo;s about 1 in 100.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Age, income and marital status are counted together from the Census Bureau&rsquo;s Current Population Survey (March 2025); &ldquo;no kids&rdquo; means never had a child, from the Census Bureau&rsquo;s June 2024 fertility survey, matched to age and marital status. Height and obesity come from the CDC&rsquo;s measured health survey (NHANES 2021&ndash;2023) for each age group and are applied on top as if unrelated to income or marriage, so treat combined figures as close estimates. Income is personal income before tax. &ldquo;Not married&rdquo; includes divorced, widowed and separated women, and isn&rsquo;t the same as single. For height alone, see <a href="/blog/percentage-of-women-5-9-or-taller.html">what percentage of women are 5&prime;9&Prime; or taller</a>.</p>
${cta("Find out how rare your own list is.")}`,
    };
  },
};

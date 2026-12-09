// Published 2026-12-09. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "percentage-of-people-obese-by-age",
  date: "2026-12-09",
  build({ run, pct, count, table, NOT_OBESE, cta }) {
    const AGE_GROUPS = [[18, 29], [30, 39], [40, 49], [50, 59], [60, 69], [70, 80]];
    const obese = (targetSex, ageLo, ageHi) => run({ targetSex, ageLo, ageHi, selectedBodyTypes: ["obese"] });

    const ageRows = AGE_GROUPS.map(([a, b]) => {
      const m = obese("men", a, b);
      const w = obese("women", a, b);
      return [`${a}&ndash;${b}`, `${pct(m.pct)}<br>${count(m.matchingCount)}`, `${pct(w.pct)}<br>${count(w.matchingCount)}`];
    });
    const allMen = obese("men", 18, 80);
    const allWomen = obese("women", 18, 80);
    ageRows.push(["All, 18&ndash;80", `${pct(allMen.pct)}<br>${count(allMen.matchingCount)}`, `${pct(allWomen.pct)}<br>${count(allWomen.matchingCount)}`]);

    const poolRows = ["men", "women"].map((sex) => {
      const base = { targetSex: sex, ageLo: 25, ageHi: 35, excludeMarried: true };
      const before = run(base).matchingCount;
      const after = run({ ...base, selectedBodyTypes: NOT_OBESE }).matchingCount;
      return [`Unmarried ${sex}, 25&ndash;35`, count(before), count(after), pct((after / before) * 100)];
    });

    return {
      title: "What Percentage of People Are Obese, by Age? Men and Women | Out Of Pocket TV",
      description: "About 2 in 5 American adults are obese: 39% of men and 41% of women, measured. It's lowest under 30 and about half of women in their fifties. By age.",
      h1: "What percentage of people are obese, by age?",
      summary: "About 2 in 5 American adults are obese, from about 29% under 30 to about half of women in their fifties. By age and sex.",
      body: `      <p class="content-lede">About <strong>2 in 5</strong> American adults are obese: 39% of men and 41% of women aged 18 to 80, measured rather than self-reported. It&rsquo;s lowest under 30, at 29% of men and 30% of women, and highest among women in their fifties, at about <strong>half</strong>.</p>

      <p>&ldquo;Not obese&rdquo; is one of the standards in the calculator. Here is how common obesity is at each age, for men and for women, and what leaving it out does to a pool.</p>

      <h2>By age</h2>
      <p>Share and number of U.S. adults in each age group with obesity (a body mass index of 30 or more):</p>
      ${table(["Age", "Men", "Women"], ageRows)}

      <h2>What &ldquo;not obese&rdquo; does to a pool</h2>
      <p>Unmarried men and women aged 25 to 35, before and after adding &ldquo;not obese&rdquo;:</p>
      ${table(["Pool", "Before", "Not obese", "Share kept"], poolRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>Obesity rises from the twenties to middle age.</strong> Under 30, 29% of men and 30% of women are obese. For men it peaks at about 46% in their forties and fifties; for women, at about 51% in their fifties.</li>
        <li><strong>Women and men are close overall, but not at every age.</strong> 41% of women against 39% of men. Women are higher in their thirties (43% against 39%) and fifties (51% against 45%); men are slightly higher in their forties (46% against 44%) and seventies (38% against 36%).</li>
        <li><strong>As a standard, &ldquo;not obese&rdquo; is fairly mild.</strong> It keeps about two-thirds of unmarried men and women aged 25 to 35, a similar cut to &ldquo;not married&rdquo; or &ldquo;no kids&rdquo;. See <a href="/blog/are-my-standards-too-high.html">every standard, ranked</a>.</li>
        <li><strong>It matters more the older the pool.</strong> Because obesity is more common in middle age, the same standard keeps a smaller share of people in their forties and fifties than of people in their twenties.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Obesity comes from the CDC&rsquo;s National Health and Nutrition Examination Survey (NHANES, 2021&ndash;2023), which measures height and weight rather than asking for them, by age group and sex. Obesity here means a body mass index (BMI) of 30 or more, the standard medical cut-off. BMI is a rough measure: it can&rsquo;t tell muscle from fat, so some very muscular people count as obese. The CDC&rsquo;s own headline figures, for adults 20 and over, are 39.2% of men and 41.3% of women; the shares above are for ages 18 to 80, which is why they differ slightly. Build is applied on top of the Census counts for each age as if unrelated to income or marriage. <a href="/how-it-works.html">How the odds are calculated</a> explains how the calculator&rsquo;s &ldquo;athletic&rdquo; option is estimated.</p>
${cta("Set your own standards and see what each one does to the pool.")}`,
    };
  },
};

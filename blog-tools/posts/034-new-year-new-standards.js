// Published 2027-01-01. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "new-year-new-standards",
  date: "2027-01-01",
  build({ run, count, table, NOT_OBESE, cta }) {
    const times = (x) => `${x.toFixed(1)} times`;

    // A typical list, then each standard loosened by one small step.
    const study = (base, steps) => {
      const before = run(base).matchingCount;
      const rows = steps
        .map(([label, change]) => {
          const after = run({ ...base, ...change }).matchingCount;
          return { label, after, x: after / before };
        })
        .sort((a, b) => b.x - a.x);
      return { before, rows };
    };
    const rowsOf = (s) => s.rows.map((r) => [r.label, count(r.after), times(r.x)]);

    const forMen = { ageLo: 25, ageHi: 35, excludeMarried: true, minHeight: 72, minIncome: 100000, selectedBodyTypes: NOT_OBESE, excludeKids: true };
    const men = study(forMen, [
      ["Height: 6&prime;0&Prime; &rarr; 5&prime;10&Prime;", { minHeight: 70 }],
      ["Income: $100,000 &rarr; $75,000", { minIncome: 75000 }],
      ["Drop &ldquo;not obese&rdquo;", { selectedBodyTypes: [] }],
      ["Drop &ldquo;never had kids&rdquo;", { excludeKids: false }],
      ["Age: 25&ndash;35 &rarr; 25&ndash;40", { ageHi: 40 }],
    ]);
    const forWomen = { targetSex: "women", ageLo: 22, ageHi: 30, excludeMarried: true, minHeight: 65, minIncome: 50000, selectedBodyTypes: NOT_OBESE, excludeKids: true };
    const women = study(forWomen, [
      ["Height: 5&prime;5&Prime; &rarr; 5&prime;3&Prime;", { minHeight: 63 }],
      ["Income: $50,000 &rarr; $25,000", { minIncome: 25000 }],
      ["Drop &ldquo;not obese&rdquo;", { selectedBodyTypes: [] }],
      ["Drop &ldquo;never had kids&rdquo;", { excludeKids: false }],
      ["Age: 22&ndash;30 &rarr; 22&ndash;35", { ageHi: 35 }],
    ]);
    const last = (s) => s.rows[s.rows.length - 1].label;
    if (!men.rows[0].label.startsWith("Height") || !women.rows[0].label.startsWith("Income") || !last(men).startsWith("Age") || !last(women).startsWith("Age")) {
      throw new Error("the biggest or smallest change moved; rewrite the post");
    }

    const both = (base, change) => run({ ...base, ...change }).matchingCount;
    const menBoth = both(forMen, { minHeight: 70, minIncome: 75000 });
    const womenBoth = both(forWomen, { minHeight: 63, minIncome: 25000 });
    const menAll = both(forMen, { minHeight: 70, minIncome: 75000, selectedBodyTypes: [], excludeKids: false, ageHi: 40 });
    const mTop = men.rows[0];
    const wTop = women.rows[0];
    const mAge = men.rows.find((r) => r.label.startsWith("Age"));

    return {
      title: "New Year, New Standards: The One Change That Grows Your Dating Pool the Most | Out Of Pocket TV",
      description: `For a woman looking for a 6\u20320\u2033 man earning $100k, dropping the height minimum two inches grows the pool ${times(mTop.x)}. The one change that matters most.`,
      h1: "New year, new standards: the one change that grows your pool most",
      summary: "Take a typical dating list, loosen one standard at a time, and see which change grows the pool most. For men it's height; for women it's income.",
      body: `      <p class="content-lede">If your list for a man is 25 to 35, unmarried, 6&prime;0&Prime; or taller, earning $100,000 or more, not obese and never had kids, the <strong>one change that grows your pool most</strong> is lowering the height minimum to 5&prime;10&Prime;. It takes the pool from about ${count(men.before)} men to ${count(mTop.after)}, <strong>${times(mTop.x)}</strong> as many. For a typical list for a woman, the biggest single change is the income minimum.</p>

      <p>No judgement on anyone&rsquo;s list. This just shows which standard is doing the most work, so if you decide to loosen one for the new year, you know which one moves the needle. Each change below is one small step, with everything else on the list left as it was.</p>

      <h2>A list for a man, one change at a time</h2>
      <p>Start: men aged 25 to 35, unmarried, 6&prime;0&Prime;+, $100,000+, not obese, never had kids. That&rsquo;s about <strong>${count(men.before)}</strong> men in the U.S.</p>
      ${table(["One change", "Men in the pool", "Times as many"], rowsOf(men))}

      <h2>A list for a woman, one change at a time</h2>
      <p>Start: women aged 22 to 30, unmarried, 5&prime;5&Prime;+, $50,000+, not obese, never had kids. That&rsquo;s about <strong>${count(women.before)}</strong> women in the U.S.</p>
      ${table(["One change", "Women in the pool", "Times as many"], rowsOf(women))}

      <h2>What stands out</h2>
      <ul>
        <li><strong>The biggest lever is different for each list.</strong> For the man&rsquo;s list it&rsquo;s two inches of height (${times(mTop.x)} the pool). For the woman&rsquo;s list it&rsquo;s $25,000 of income (${times(wTop.x)}).</li>
        <li><strong>Two changes beat one by a lot.</strong> Loosening both height and income on the man&rsquo;s list gives ${count(menBoth)} men; on the woman&rsquo;s list, ${count(womenBoth)} women.</li>
        <li><strong>Age is the weakest lever on both lists.</strong> Five more years of age on the man&rsquo;s list only gets you to ${count(mAge.after)} men, ${times(mAge.x)} the pool.</li>
        <li><strong>All five changes together</strong> on the man&rsquo;s list give ${count(menAll)} men, ${times(menAll / men.before)} the starting pool.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Age, income and marital status are counted together from the Census Bureau&rsquo;s Current Population Survey (March 2025), and &ldquo;never had kids&rdquo; is matched to age and marital status from Census fertility data. Height and obesity come from the CDC&rsquo;s measured health survey (NHANES 2021&ndash;2023) for each age and are applied on top as if unrelated to income or marriage, so treat combined figures as close estimates. Income is personal income before tax. &ldquo;Unmarried&rdquo; includes divorced, widowed and separated people, and isn&rsquo;t the same as single. For how much each standard narrows the pool on its own, see <a href="/blog/are-my-standards-too-high.html">are my standards too high?</a></p>
${cta("Try loosening one thing on your own list.")}`,
    };
  },
};

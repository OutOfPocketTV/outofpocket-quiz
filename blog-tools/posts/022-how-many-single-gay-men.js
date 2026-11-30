// Published 2026-11-30. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "how-many-single-gay-men",
  date: "2026-11-30",
  build({ run, pct, count, cell, table, cta }) {
    const AGE_GROUPS = [[18, 24], [25, 29], [30, 34], [35, 44], [45, 54], [55, 64], [65, 80]];
    const gl = { selectedOrientations: ["gayLesbian"] };

    const ageRows = AGE_GROUPS.map(([ageLo, ageHi]) => {
      const men = run({ ...gl, ageLo, ageHi });
      const menSingle = run({ ...gl, ageLo, ageHi, excludeMarried: true });
      const women = run({ ...gl, targetSex: "women", ageLo, ageHi });
      const womenSingle = run({ ...gl, targetSex: "women", ageLo, ageHi, excludeMarried: true });
      return [`${ageLo}&ndash;${ageHi}`, pct(men.pct), count(menSingle.matchingCount), pct(women.pct), count(womenSingle.matchingCount)];
    });

    const step = (base, steps) => {
      let list = { ...base };
      return steps.map(([label, f]) => {
        list = { ...list, ...f };
        const r = run(list);
        return [label, cell(r), count(r.matchingCount)];
      });
    };
    const menSteps = step({ ...gl, ageLo: 25, ageHi: 35 }, [
      ["Gay, unmarried, aged 25&ndash;35", { excludeMarried: true }],
      ["&hellip; and has never had a child", { excludeKids: true }],
      ["&hellip; and 6&prime;0&Prime; or taller", { minHeight: 72 }],
    ]);
    const womenSteps = step({ ...gl, targetSex: "women", ageLo: 25, ageHi: 35 }, [
      ["Lesbian, unmarried, aged 25&ndash;35", { excludeMarried: true }],
      ["&hellip; and has never had a child", { excludeKids: true }],
    ]);

    const menAll = run(gl);
    const menUn = run({ ...gl, excludeMarried: true });
    const womenAll = run({ ...gl, targetSex: "women" });
    const womenUn = run({ ...gl, targetSex: "women", excludeMarried: true });

    return {
      title: "How Many Single Gay Men Are There in the U.S.? And Single Lesbians, by Age | Out Of Pocket TV",
      description: "About 1.6 million unmarried gay men and 1.2 million unmarried lesbians live in the U.S., by the calculator's estimate. The numbers by age, and a typical list.",
      h1: "How many single gay men are there in the U.S.?",
      summary: "About 1.6 million unmarried gay men and 1.2 million unmarried lesbians, by age, with a typical list for ages 25 to 35.",
      body: `      <p class="content-lede">About <strong>1.6 million</strong> gay men in the U.S. aren&rsquo;t married, by the calculator&rsquo;s estimate, out of about ${count(menAll.matchingCount)} gay men aged 18 to 80. For lesbians it&rsquo;s about <strong>1.2 million</strong> out of ${count(womenAll.matchingCount)}.</p>

      <p>Here is how those pools break down by age, and what a typical list does to them. The figures combine the CDC&rsquo;s survey of how people describe their orientation with Census counts of who is married, so read the note at the end on what that can and can&rsquo;t tell you.</p>

      <h2>By age</h2>
      <p>Share of U.S. men who say they are gay and women who say they are lesbian, and the estimated number in each age group who aren&rsquo;t married:</p>
      ${table(["Age", "Gay men", "Unmarried gay men", "Lesbian women", "Unmarried lesbians"], ageRows)}

      <h2>A typical list</h2>
      <p>Starting from gay men and lesbians aged 25 to 35 and adding standards one at a time. Shares are of all men or all women in that age range:</p>
      ${table(["Standard", "Share of men 25&ndash;35", "Men in the U.S."], menSteps)}
      ${table(["Standard", "Share of women 25&ndash;35", "Women in the U.S."], womenSteps)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>The biggest pools are in the twenties.</strong> About 400,000 unmarried gay men and 450,000 unmarried lesbians are aged 18 to 24, more than in any other age group in the table.</li>
        <li><strong>Gay men outnumber lesbians, except among the youngest.</strong> Overall 2.5% of men say gay and 1.6% of women say lesbian. Only at 18 to 24 is the share of women who say lesbian (3.2%) higher than the share of men who say gay (2.7%).</li>
        <li><strong>A small pool gets small fast.</strong> Each standard cuts the same share it would from any pool, but the numbers left are smaller. Add 6 feet to an unmarried, childless gay man aged 25 to 35 and the pool drops to about ${count(run({ ...gl, ageLo: 25, ageHi: 35, excludeMarried: true, excludeKids: true, minHeight: 72 }).matchingCount)} men nationwide.</li>
        <li><strong>Bisexual people are a separate, larger group.</strong> More women say bisexual than lesbian, so a pool of women open to dating women is bigger than these tables. See <a href="/blog/how-many-people-are-bisexual.html">how many people are bisexual</a>.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Orientation comes from the CDC&rsquo;s National Health Interview Survey (2024), by age and sex, as people describe themselves. Marital status comes from the Census Bureau&rsquo;s Current Population Survey (March 2025). The two are separate surveys, so the calculator combines them as if being gay had nothing to do with being married: it applies the share who say gay to the number of unmarried men at each age. If gay men or lesbians marry at a different rate from everyone else, the true number of unmarried gay men and lesbians is different, and these figures can&rsquo;t show by how much. Treat them as estimates. &ldquo;Not married&rdquo; includes divorced, widowed and separated people and isn&rsquo;t the same as single.</p>
${cta("Set the orientation you&rsquo;re looking for and see your pool.")}`,
    };
  },
};

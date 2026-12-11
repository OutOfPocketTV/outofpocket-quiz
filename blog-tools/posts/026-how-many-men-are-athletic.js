// Published 2026-12-11. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "how-many-men-are-athletic",
  date: "2026-12-11",
  build({ run, pct, count, cell, table, NOT_OBESE, cta }) {
    const AGE_GROUPS = [[18, 29], [30, 39], [40, 49], [50, 59], [60, 69], [70, 80]];
    const build = (targetSex, f, types) => run({ targetSex, ...f, selectedBodyTypes: types });

    const ageRows = AGE_GROUPS.map(([ageLo, ageHi]) => [
      `${ageLo}&ndash;${ageHi}`,
      pct(build("men", { ageLo, ageHi }, ["athletic"]).pct),
      pct(build("men", { ageLo, ageHi }, NOT_OBESE).pct),
      pct(build("women", { ageLo, ageHi }, ["athletic"]).pct),
      pct(build("women", { ageLo, ageHi }, NOT_OBESE).pct),
    ]);

    const poolRows = ["men", "women"].map((sex) => {
      const base = { ageLo: 25, ageHi: 35, excludeMarried: true };
      const all = run({ targetSex: sex, ...base });
      const notObese = build(sex, base, NOT_OBESE);
      const athletic = build(sex, base, ["athletic"]);
      return [`Unmarried ${sex}, 25&ndash;35`, count(all.matchingCount), count(notObese.matchingCount), count(athletic.matchingCount)];
    });

    const men = build("men", {}, ["athletic"]);
    const women = build("women", {}, ["athletic"]);

    return {
      title: "How Many Men Are Athletic? Why It’s the Hardest Dating Number to Pin Down | Out Of Pocket TV",
      description: "By the calculator's estimate, about 1 in 5 American men and 1 in 7 women are athletic. Here is why that's the least certain number the calculator has.",
      h1: "How many men are athletic?",
      summary: "About 1 in 5 men and 1 in 7 women, by the calculator’s estimate. And why “athletic” is the least certain number it has.",
      body: `      <p class="content-lede">By the calculator&rsquo;s estimate, about <strong>1 in 5</strong> American men is athletic: ${pct(men.pct)} of men aged 18 to 80, or roughly ${count(men.matchingCount)}. For women it&rsquo;s about <strong>1 in 7</strong> (${pct(women.pct)}). But this is the least certain number in the whole calculator, and it&rsquo;s worth knowing why before you put it on a list.</p>

      <h2>Why nobody measures &ldquo;athletic&rdquo;</h2>
      <p>National health surveys weigh and measure people, so they can count how many are obese: a body mass index (BMI) of 30 or more. But BMI is just weight for height. A weightlifter and someone who never exercises can have the same BMI, so no national figure separates &ldquo;athletic&rdquo; from &ldquo;average&rdquo;.</p>
      <p>The closest thing anyone measures is how many adults meet the federal guidelines for both cardio and strength exercise. The calculator uses that to estimate that roughly a third of men who aren&rsquo;t obese, and a quarter of women, are athletic. That split is an assumption, not a measurement.</p>

      <h2>By age</h2>
      <p>Estimated share of U.S. adults who are athletic, next to the measured share who are not obese:</p>
      ${table(["Age", "Men: athletic", "Men: not obese", "Women: athletic", "Women: not obese"], ageRows)}
      <p>Because athletic is a fixed fraction of &ldquo;not obese&rdquo;, it rises and falls with obesity at each age. It doesn&rsquo;t know, for example, whether younger people exercise more.</p>

      <h2>What it does to a pool</h2>
      <p>Unmarried men and women aged 25 to 35, with no build standard, with &ldquo;not obese&rdquo;, and with &ldquo;athletic&rdquo;:</p>
      ${table(["Pool", "Everyone", "Not obese", "Athletic"], poolRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>&ldquo;Athletic&rdquo; is a much stricter standard than &ldquo;not obese&rdquo;.</strong> For unmarried men aged 25 to 35 it keeps about 3.7 million out of 16.3 million, against about 10.8 million who aren&rsquo;t obese.</li>
        <li><strong>It&rsquo;s stricter still for women.</strong> About 2.2 million of 14.0 million unmarried women aged 25 to 35, because a smaller share of non-obese women are counted as athletic.</li>
        <li><strong>If you care about fitness, &ldquo;not obese&rdquo; is the measured standard.</strong> &ldquo;Athletic&rdquo; could be off in either direction, so a result that depends on it is rougher than one that doesn&rsquo;t.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Obesity comes from the CDC&rsquo;s National Health and Nutrition Examination Survey (NHANES, 2021&ndash;2023), measured, by age group and sex. The athletic share is then a fixed fraction of the people who aren&rsquo;t obese: 34% for men and 25% for women, the calculator&rsquo;s estimate from the share of adults who meet both federal exercise guidelines. Everything else about a person is applied on top as if unrelated. <a href="/how-it-works.html">How the odds are calculated</a> sets out the same caveat, and <a href="/blog/percentage-of-people-obese-by-age.html">obesity by age</a> has the measured half.</p>
${cta("Try your list with “not obese” and with “athletic” and compare.")}`,
    };
  },
};

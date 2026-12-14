// Published 2026-12-14. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "dating-within-your-race",
  date: "2026-12-14",
  build({ run, pct, count, table, cta }) {
    const GROUPS = [["white", "White"], ["hispanic", "Hispanic"], ["black", "Black"], ["asian", "Asian"]];
    const young = { ageLo: 25, ageHi: 35 };

    const rows = GROUPS.map(([key, label]) => {
      const men = run({ ...young, selectedRaces: [key], excludeMarried: true });
      const women = run({ ...young, targetSex: "women", selectedRaces: [key], excludeMarried: true });
      return { label, key, men, women };
    });

    const poolRows = rows.map((r) => [r.label, count(r.men.matchingCount), count(r.women.matchingCount), `${Math.round((r.men.matchingCount / r.women.matchingCount) * 100)}`]);

    const shareRows = rows.map((r) => {
      const allMen = run({ ...young, selectedRaces: [r.key] }).matchingCount;
      const allWomen = run({ ...young, targetSex: "women", selectedRaces: [r.key] }).matchingCount;
      return [r.label, pct((r.men.matchingCount / allMen) * 100), pct((r.women.matchingCount / allWomen) * 100)];
    });

    const noKidsRows = rows.map((r) => [
      r.label,
      count(run({ ...young, selectedRaces: [r.key], excludeMarried: true, excludeKids: true }).matchingCount),
      count(run({ ...young, targetSex: "women", selectedRaces: [r.key], excludeMarried: true, excludeKids: true }).matchingCount),
    ]);

    return {
      title: "Dating Within Your Race: How Big Is Each Pool? Single Americans 25 to 35 | Out Of Pocket TV",
      description: "Among unmarried Americans aged 25 to 35, about 7.9 million men and 6.4 million women are white, and 3.8 million and 3.3 million are Hispanic. Every pool sized.",
      h1: "Dating within your race: how big is each pool?",
      summary: "How many unmarried White, Hispanic, Black and Asian men and women there are aged 25 to 35, from Census counts.",
      body: `      <p class="content-lede">Among unmarried Americans aged 25 to 35, about <strong>7.9 million men and 6.4 million women</strong> are white, about 3.8 million and 3.3 million are Hispanic, about 3.1 million and 2.9 million are Black, and about 1.2 million and 900,000 are Asian.</p>

      <p>Race is one of the standards in the calculator. Unlike most of the others, it&rsquo;s counted together with age and marital status from the same Census records, so these are real counts of people who are both. Here is how big each pool is, and how it differs for men and women.</p>

      <h2>Unmarried, aged 25 to 35</h2>
      <p>Number of unmarried U.S. men and women aged 25 to 35 in each group, and unmarried men for every 100 unmarried women:</p>
      ${table(["Group", "Unmarried men", "Unmarried women", "Men per 100 women"], poolRows)}

      <h2>Share who aren&rsquo;t married</h2>
      <p>Of all men and women aged 25 to 35 in each group, the share who aren&rsquo;t married:</p>
      ${table(["Group", "Men", "Women"], shareRows)}

      <h2>Unmarried and no kids</h2>
      <p>Unmarried men and women aged 25 to 35 in each group who have never had a child:</p>
      ${table(["Group", "Men", "Women"], noKidsRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>Unmarried men outnumber unmarried women in every group at this age.</strong> The gap is smallest among Black Americans, at about 105 men for every 100 women, and largest among Asian Americans, at about 136.</li>
        <li><strong>How many are married differs a lot by group.</strong> At 25 to 35, about 82% of Black men and 75% of Black women aren&rsquo;t married, against about 59% of white men and 50% of white women. Among Asian women it&rsquo;s about 43%, the lowest of any group here.</li>
        <li><strong>Pool size and share aren&rsquo;t the same thing.</strong> Unmarried Black men are a smaller pool than unmarried white men, but a much larger share of Black men that age are unmarried.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Age, race or Hispanic origin, and marital status are counted together from the individual records of the Census Bureau&rsquo;s Current Population Survey (March 2025, about 108,000 adults), weighted to represent the U.S. &ldquo;White&rdquo; means white and not Hispanic; &ldquo;Hispanic&rdquo; is Hispanic or Latino of any race; &ldquo;Black&rdquo; and &ldquo;Asian&rdquo; include the small number of people who are also Hispanic, so the groups overlap slightly. Multiracial people and other groups aren&rsquo;t covered by the calculator&rsquo;s options. Children come from a separate Census survey by age and marital status, not by race, so the last table applies the same rates for each age and marital status to every group. &ldquo;Not married&rdquo; includes divorced, widowed and separated people and isn&rsquo;t the same as single.</p>
${cta("Set the groups you&rsquo;re open to and see your pool.")}`,
    };
  },
};

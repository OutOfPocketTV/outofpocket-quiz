// Published 2026-12-28. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "states-with-the-lowest-obesity-rates",
  date: "2026-12-28",
  build({ run, runPlace, W, table, NOT_OBESE, cta }) {
    const S = W.QuizUSStates;
    const p1 = (x) => `${x.toFixed(1)}%`;
    // Differences of the rounded figures shown, so the prose matches the table.
    const gap = (a, b) => (+a.toFixed(1) - +b.toFixed(1)).toFixed(1);
    const obese = (r) => 100 - r.pct;

    const states = Object.keys(S.STATES).map((code) => ({
      code,
      name: S.getStateMeta(code).name,
      men: obese(runPlace(code, { selectedBodyTypes: NOT_OBESE })),
      women: obese(runPlace(code, { targetSex: "women", selectedBodyTypes: NOT_OBESE })),
    }));
    const sorted = [...states].sort((a, b) => a.men - b.men || a.name.localeCompare(b.name));
    const usMen = obese(run({ selectedBodyTypes: NOT_OBESE }));
    const usWomen = obese(run({ targetSex: "women", selectedBodyTypes: NOT_OBESE }));

    // The published rates are rounded, so several states come out exactly
    // level; they share a rank ("4=") rather than being ordered by noise.
    const key = (s) => s.men.toFixed(1);
    const rankOf = (s) => {
      const rank = 1 + sorted.filter((o) => key(o) !== key(s) && o.men < s.men).length;
      const tied = sorted.filter((o) => key(o) === key(s)).length > 1;
      return tied ? `${rank}=` : `${rank}`;
    };
    const rows = sorted.map((s) => [rankOf(s), s.name, p1(s.men), p1(s.women)]);
    rows.push(["", "<strong>United States</strong>", p1(usMen), p1(usWomen)]);

    const low = sorted.filter((s) => key(s) === key(sorted[0]));
    const high = sorted[sorted.length - 1];
    if (low.map((s) => s.code).join() !== "CO,DC,HI" || high.code !== "WV") {
      throw new Error("lowest/highest states changed; rewrite the lede");
    }
    const by = (c) => states.find((s) => s.code === c);
    const [co, wv, ca, tx, fl, ny] = ["CO", "WV", "CA", "TX", "FL", "NY"].map(by);
    const bigRows = [ca, tx, fl, ny].map((s) => [s.name, p1(s.men), p1(s.women), rankOf(s)]);

    return {
      title: "Which States Have the Lowest Obesity Rates? All 50 States Ranked | Out Of Pocket TV",
      description: `Colorado, Hawaii and Washington, D.C. have the lowest adult obesity rates: ${p1(co.men)} of men against ${p1(usMen)} nationally. West Virginia is highest.`,
      h1: "States with the lowest obesity rates",
      summary: "Colorado, Hawaii and Washington, D.C. have the lowest adult obesity rates in the U.S.; West Virginia has the highest. All 50 states and D.C., ranked.",
      body: `      <p class="content-lede">Colorado and Hawaii, along with Washington, D.C., have the <strong>lowest adult obesity rates</strong> in the U.S.: about <strong>${p1(co.men)}</strong> of men and ${p1(co.women)} of women, against ${p1(usMen)} and ${p1(usWomen)} nationally. West Virginia is highest, at ${p1(wv.men)} of men and ${p1(wv.women)} of women.</p>

      <p>For dating, that turns into how much the calculator&rsquo;s &ldquo;not obese&rdquo; standard narrows the pool where you live. In Colorado it rules out about ${Math.round(co.men / 10)} men in 10; in West Virginia it rules out nearly ${Math.round(wv.men / 10)} in 10. Here is every state.</p>

      <h2>Every state, ranked</h2>
      <p>Share of adults aged 18 to 80 who are obese (a BMI of 30 or more), lowest first, ranked on the men&rsquo;s rate:</p>
      ${table(["Rank", "State", "Men obese", "Women obese"], rows)}

      <h2>The biggest states</h2>
      <p>Where the four most populous states land:</p>
      ${table(["State", "Men obese", "Women obese", "Rank"], bigRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>The gap is wide.</strong> From the lowest states to West Virginia is ${gap(wv.men, co.men)} points for men and ${gap(wv.women, co.women)} for women.</li>
        <li><strong>The lowest rates are mostly in the West and Northeast.</strong> After Colorado, Hawaii and D.C. come Massachusetts and California. The highest are mostly in the South: West Virginia, then Arkansas and Mississippi, then Alabama and Kentucky.</li>
        <li><strong>California and Texas are far apart.</strong> California is at ${p1(ca.men)} for men, Texas at ${p1(tx.men)}, a gap of ${gap(tx.men, ca.men)} points between the two most populous states.</li>
        <li><strong>Women&rsquo;s rates are a little higher everywhere.</strong> That&rsquo;s true nationally, and the state figures carry the same gap, because states publish one overall rate rather than one for each sex.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Each state&rsquo;s figure starts from the CDC&rsquo;s state adult obesity rate (BRFSS), which is a phone survey where people report their own height and weight. The calculator&rsquo;s national figure comes from the CDC&rsquo;s measured survey (NHANES 2021&ndash;2023), where people are weighed. So each state is scaled by how its share of adults who aren&rsquo;t obese compares with the national average in the CDC&rsquo;s phone survey, and that is applied to the measured national figure. That&rsquo;s why these rates run higher than the CDC&rsquo;s state map, while keeping the same order. The state rates are rounded, so states that look level here really are level in the data. They cover all adults, not just single ones. For how obesity changes with age, see <a href="/blog/percentage-of-people-obese-by-age.html">the percentage of people who are obese by age</a>, and for what it does to the rest of a list, <a href="/blog/are-my-standards-too-high.html">are my standards too high?</a></p>
${cta("Pick your state and see how your standards narrow the pool.")}`,
    };
  },
};

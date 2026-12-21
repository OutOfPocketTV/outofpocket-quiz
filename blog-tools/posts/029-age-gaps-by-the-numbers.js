// Published 2026-12-21. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "age-gaps-by-the-numbers",
  date: "2026-12-21",
  build({ run, count, table, cta }) {
    // Unmarried people in an age window, clipped to the calculator's 18 to 80.
    // A window entirely under 18 returns null rather than a misleading zero.
    const U = (targetSex, lo, hi) => {
      const a = Math.max(18, lo);
      const b = Math.min(80, hi);
      return a > b ? null : run({ targetSex, ageLo: a, ageHi: b, excludeMarried: true }).matchingCount;
    };
    const show = (n) => (n == null ? "n/a" : count(n));
    const AGES = [25, 30, 35, 40, 45, 50, 60];

    const menRows = AGES.map((x) => [`${x}`, show(U("women", x - 2, x + 2)), show(U("women", x - 7, x - 3)), show(U("women", x - 12, x - 8))]);
    const womenRows = AGES.map((x) => [`${x}`, show(U("men", x - 2, x + 2)), show(U("men", x + 3, x + 7)), show(U("men", x + 8, x + 12))]);

    // "Half your age plus seven": the youngest acceptable partner is x/2 + 7,
    // so the oldest is 2(x - 7).
    const ruleRows = [25, 30, 40, 50].map((x) => {
      const lo = Math.ceil(x / 2 + 7);
      const hi = 2 * (x - 7);
      return [`${x}`, `${lo}&ndash;${x}`, show(U("women", lo, x)), `${x}&ndash;${Math.min(80, hi)}`, show(U("men", x, hi))];
    });

    const same30 = U("women", 28, 32);
    const young30 = U("women", 18, 22);
    const mSame30 = U("men", 28, 32);
    const mOld30 = U("men", 38, 42);

    return {
      title: "Age Gaps by the Numbers: How Many Singles Are Older or Younger Than You? | Out Of Pocket TV",
      description: `For a 30-year-old man there are ${count(young30)} unmarried women 8 to 12 years younger, against ${count(same30)} his own age. Age gaps, by the numbers.`,
      h1: "Age gaps by the numbers",
      summary: "How many unmarried people there are your age, a few years either side, and a decade apart, for men and women, plus the half-your-age-plus-seven rule.",
      body: `      <p class="content-lede">For a 30-year-old man, there are about <strong>${count(young30)}</strong> unmarried women 8 to 12 years younger, against about <strong>${count(same30)}</strong> within two years of his own age. For a 30-year-old woman it runs the other way: about ${count(mSame30)} unmarried men around her age, and ${count(mOld30)} a decade older.</p>

      <p>That isn&rsquo;t about preferences. It&rsquo;s that younger adults are much more likely to be unmarried, so the pool of single people gets bigger the younger the window you look at. Here is the effect at every age.</p>

      <h2>For men: unmarried women by age gap</h2>
      <p>Unmarried U.S. women within two years of a man&rsquo;s age, 3 to 7 years younger, and 8 to 12 years younger. Each window covers five years of age, so they compare directly:</p>
      ${table(["His age", "Her age within 2 years", "3&ndash;7 years younger", "8&ndash;12 years younger"], menRows)}

      <h2>For women: unmarried men by age gap</h2>
      <p>Unmarried U.S. men within two years of a woman&rsquo;s age, 3 to 7 years older, and 8 to 12 years older:</p>
      ${table(["Her age", "His age within 2 years", "3&ndash;7 years older", "8&ndash;12 years older"], womenRows)}

      <h2>The half-your-age-plus-seven rule</h2>
      <p>The old rule of thumb says the youngest person you should date is half your age plus seven, which also makes the oldest twice your age minus 14. Here is how many unmarried women fall between that floor and a man&rsquo;s own age, and how many unmarried men fall between a woman&rsquo;s own age and that ceiling:</p>
      ${table(["Age", "Rule&rsquo;s range below", "Unmarried women", "Rule&rsquo;s range above", "Unmarried men"], ruleRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>Looking younger widens the pool; looking older narrows it.</strong> Up to about 40, each step younger adds unmarried people and each step older removes them, for men and women alike.</li>
        <li><strong>The effect fades with age.</strong> From the mid-forties the windows are much closer together, and at 60 there are more unmarried women around a man&rsquo;s own age than 3 to 12 years younger, because the share of people who aren&rsquo;t married rises again later in life.</li>
        <li><strong>The rule&rsquo;s ranges are wide.</strong> They span many more years than the five-year windows above, so they hold far more people; compare them with each other rather than with the tables above.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Counted from the individual records of the Census Bureau&rsquo;s Current Population Survey (March 2025), which reports age and marital status for the same people. &ldquo;Unmarried&rdquo; means never married, divorced, widowed or separated, and isn&rsquo;t the same as single. These are the numbers of people who exist at each age, not who is looking, or who would date someone younger or older; the calculator covers ages 18 to 80, so windows below 18 show n/a. For the pool right around your own age, see <a href="/blog/single-people-your-age.html">how many single people are your age</a>.</p>
${cta("Set your own age range and see how the pool changes.")}`,
    };
  },
};

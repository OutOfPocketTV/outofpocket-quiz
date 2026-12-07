// Published 2026-12-07. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "how-many-people-gamble",
  date: "2026-12-07",
  build({ run, pct, count, cell, table, NOT_OBESE, cta }) {
    const whoRows = ["men", "women"].map((sex) => {
      const all = run({ targetSex: sex });
      const no = run({ targetSex: sex, excludeGambles: true });
      return [sex === "men" ? "Men" : "Women", `${pct(100 - no.pct)}<br>${count(all.matchingCount - no.matchingCount)}`, `${pct(no.pct)}<br>${count(no.matchingCount)}`];
    });

    const poolRows = ["men", "women"].map((sex) => {
      const base = { targetSex: sex, ageLo: 25, ageHi: 35, excludeMarried: true };
      return [`Unmarried ${sex}, 25&ndash;35`, count(run(base).matchingCount), count(run({ ...base, excludeGambles: true }).matchingCount)];
    });

    const him = { ageLo: 28, ageHi: 38, excludeMarried: true, minHeight: 72, minIncome: 100000, excludeKids: true, selectedBodyTypes: NOT_OBESE, selectedOrientations: ["straight"] };
    const her = { targetSex: "women", ageLo: 22, ageHi: 30, excludeMarried: true, excludeKids: true, selectedBodyTypes: NOT_OBESE, minHeight: 65, selectedOrientations: ["straight"] };
    const listRows = [
      ["A man aged 28&ndash;38: unmarried, 6&prime;0&Prime;+, $100k+, no kids, not obese, straight", him],
      ["A woman aged 22&ndash;30: unmarried, no kids, not obese, 5&prime;5&Prime;+, straight", her],
    ].map(([label, f]) => {
      const before = run(f);
      const after = run({ ...f, excludeGambles: true });
      return [label, `${cell(before)}<br>${count(before.matchingCount)}`, `${cell(after)}<br>${count(after.matchingCount)}`];
    });

    return {
      title: "How Many People Gamble? And What “Doesn’t Gamble” Does to Your Dating Pool | Out Of Pocket TV",
      description: "About 2 in 3 American men and 58% of women gambled or bet in the past year. So a “doesn’t gamble” standard keeps only about a third of men.",
      h1: "How many people gamble?",
      summary: "About 2 in 3 American men and 58% of women gambled in the past year, which makes “doesn’t gamble” a stricter standard than it sounds.",
      body: `      <p class="content-lede">About <strong>2 in 3</strong> American men gambled or bet in the past year, and so did about <strong>58% of women</strong>. That makes &ldquo;doesn&rsquo;t gamble&rdquo; a much stricter standard than it sounds: it keeps only about a third of men.</p>

      <p>Gambling is one of the standards in the calculator. Here is how many Americans gamble, and what leaving them out does to a pool.</p>

      <h2>Who gambled in the past year</h2>
      <p>U.S. adults aged 18 to 80:</p>
      ${table(["", "Gambled or bet", "Didn&rsquo;t"], whoRows)}

      <h2>What it does to a pool</h2>
      <p>Unmarried men and women aged 25 to 35, before and after adding &ldquo;doesn&rsquo;t gamble&rdquo;:</p>
      ${table(["Pool", "Before", "Doesn&rsquo;t gamble"], poolRows)}

      <p>And on two full lists from <a href="/blog/odds-of-finding-your-perfect-match.html">the odds of finding your perfect match</a>:</p>
      ${table(["List", "Before", "Plus doesn&rsquo;t gamble"], listRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>For men it&rsquo;s stricter than most other standards.</strong> Among men aged 25 to 35, &ldquo;doesn&rsquo;t gamble&rdquo; keeps 34%, against 64% for not married, 60% for no kids, 66% for not obese and 55% for earning $50,000. Only standards like $100,000 (20%) or 6 feet (18%) are stricter.</li>
        <li><strong>Women are less likely to gamble, but most still do.</strong> 42% of women didn&rsquo;t gamble in the past year, against 34% of men.</li>
        <li><strong>On a long list, it can cut the pool by two-thirds.</strong> The man&rsquo;s list above goes from about 162,000 men to about 55,000 when you add it. The woman&rsquo;s list falls by 58%, from about 2.4 million to 1.0 million.</li>
        <li><strong>It cuts every list by the same proportion.</strong> Because the calculator uses one figure at every age, and treats gambling as unrelated to your other standards, adding it always removes about two-thirds of the men or 58% of the women left, whatever else is on the list. If it matters less to you than your other standards, it&rsquo;s one of the cheapest ways to grow a small result.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>The figures come from The Harris Poll for NerdWallet (December 2023, 2,061 U.S. adults): 34% of men and 42% of women said they hadn&rsquo;t gambled or bet in the past year. That is one survey, and it doesn&rsquo;t give separate figures by age for each sex, so the calculator uses the same share at every age; younger and older people may well differ. What counts as gambling depends on how the survey asked, so a different survey could find a different share. Gambling is applied on top of the Census counts as if unrelated to age, income or marriage. See <a href="/how-it-works.html">how the odds are calculated</a> for every source.</p>
${cta("Try your list with and without the gambling standard.")}`,
    };
  },
};

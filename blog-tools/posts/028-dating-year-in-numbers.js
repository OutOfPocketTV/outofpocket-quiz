// Published 2026-12-18. See blog-tools/README.md for how posts work.
// A year-end roundup: every figure is recomputed here from the engine, not
// copied from the posts it links to, so it can't drift from the calculator.
module.exports = {
  slug: "dating-year-in-numbers",
  date: "2026-12-18",
  build({ run, runPlace, W: W_, pct, count, oneIn, NOT_OBESE, cta }) {
    const W = { targetSex: "women" };
    const one = (r) => oneIn(r.pct).replace("about ", "");

    const sixSix = run({ minHeight: 72, minIncome: 100000 });
    const sixSixSingle = run({ minHeight: 72, minIncome: 100000, excludeMarried: true });
    const sixFive = run({ minHeight: 77 });
    const unmarried = run({ excludeMarried: true });
    const unmarried100 = run({ excludeMarried: true, minIncome: 100000 });
    const women100 = run({ ...W, minIncome: 100000 });
    const under58 = 100 - run({ minHeight: 68 }).pct;
    const women59 = run({ ...W, minHeight: 69 });
    const sanJose = runPlace("SJC", { minIncome: 100000 });
    const ukSix = run({ minHeight: 72 }, "GB");
    const auSix = run({ minHeight: 72 }, "AU");
    const gamble = run({ excludeGambles: true });
    const biYoung = run({ ...W, ageLo: 18, ageHi: 24, selectedOrientations: ["bisexual"] });
    const sixFiveRich = run({ ageLo: 25, ageHi: 35, excludeMarried: true, minHeight: 77, minIncome: 250000 });
    const under59 = 100 - run({ minHeight: 69 }).pct;
    const men63 = run({ minHeight: 75 });
    const m50 = run({ ageLo: 47, ageHi: 53, excludeMarried: true }).matchingCount;
    const w50 = run({ ...W, ageLo: 47, ageHi: 53, excludeMarried: true }).matchingCount;
    // The San Jose line says it tops the metros; fail the build if it ever doesn't.
    const metroTop = Object.keys(W_.QuizUSMetros.METROS).every((c) => runPlace(c, { minIncome: 100000 }).pct <= sanJose.pct);
    if (!metroTop) throw new Error("dating-year-in-numbers: San Jose is no longer the top metro for $100k men");

    // Unmarried men per 100 unmarried women within three years of 30.
    const m30 = run({ ageLo: 27, ageHi: 33, excludeMarried: true }).matchingCount;
    const w30 = run({ ...W, ageLo: 27, ageHi: 33, excludeMarried: true }).matchingCount;

    // Married vs unmarried men aged 35-44 earning $100k.
    const allM = run({ ageLo: 35, ageHi: 44 }).matchingCount;
    const unM = run({ ageLo: 35, ageHi: 44, excludeMarried: true }).matchingCount;
    const earnM = run({ ageLo: 35, ageHi: 44, minIncome: 100000 }).matchingCount;
    const unEarnM = run({ ageLo: 35, ageHi: 44, minIncome: 100000, excludeMarried: true }).matchingCount;
    const marriedShare = ((earnM - unEarnM) / (allM - unM)) * 100;
    const unmarriedShare = (unEarnM / unM) * 100;

    // The long list from the perfect-match post, end to end.
    const longList = run({ ageLo: 28, ageHi: 38, excludeMarried: true, minHeight: 72, minIncome: 100000, excludeKids: true, selectedBodyTypes: NOT_OBESE, selectedOrientations: ["straight"], excludeGambles: true });

    const facts = [
      [one(sixSix), `American men is 6 feet or taller <em>and</em> earns $100,000 or more. Add &ldquo;not married&rdquo; and it&rsquo;s ${one(sixSixSingle)}.`, "6-foot-6-figures", "How many men are 6 feet tall and make six figures?"],
      [one(sixFive), `American men is 6&prime;5&Prime; or taller. Add unmarried, aged 25 to 35 and earning $250,000 a year, and it&rsquo;s about ${count(sixFiveRich.matchingCount)} men in the whole country.`, "how-many-men-are-6-5", "How many men are 6&prime;5&Prime; or taller?"],
      [`${pct(under58)}`, `of American men are under 5&prime;8&Prime;, and ${pct(under59)} are under 5&prime;9&Prime;.`, "percentage-of-men-under-5-8", "What percentage of men are under 5&prime;8&Prime;?"],
      [one(women59), `American women is 5&prime;9&Prime; or taller (${pct(women59.pct)}), about as rare as a man who is 6&prime;3&Prime; or taller (${pct(men63.pct)}).`, "percentage-of-women-5-9-or-taller", "What percentage of women are 5&prime;9&Prime; or taller?"],
      [count(unmarried100.matchingCount), `unmarried American men earn six figures: ${oneIn((unmarried100.matchingCount / unmarried.matchingCount) * 100)} unmarried men.`, "how-many-single-men-make-100k", "How many single men make $100k?"],
      [one(women100), "American women earns $100,000 or more.", "how-many-women-make-six-figures", "How many women make six figures?"],
      [`${(marriedShare / unmarriedShare).toFixed(1)}&times;`, `as likely: married men aged 35 to 44 against unmarried men the same age, at earning six figures (${pct(marriedShare)} against ${pct(unmarriedShare)}).`, "do-married-men-earn-more", "Do married men earn more?"],
      [`${Math.round((m30 / w30) * 100)}`, `unmarried men for every 100 unmarried women within three years of age 30. Around 50 it flips, to ${Math.round((m50 / w50) * 100)} men per 100 women.`, "single-people-your-age", "Cuffing season: how many single people are your age?"],
      [pct(sanJose.pct), "of men in the San Jose metro earn $100,000 or more, the highest of the 40 biggest U.S. metros.", "best-cities-to-find-a-man-who-makes-100k", "The best U.S. cities to find a man who makes $100k"],
      [`${pct(ukSix.pct)} / ${pct(auSix.pct)}`, "of men in the UK and in Australia are 6 feet or taller, by the calculator&rsquo;s estimate.", "percentage-of-australian-men-6-feet-tall", "What percentage of men in Australia are 6 feet tall?"],
      [pct(biYoung.pct), "of American women aged 18 to 24 describe themselves as bisexual.", "how-many-people-are-bisexual", "How many people are bisexual?"],
      [pct(100 - gamble.pct), "of American men gambled or bet in the past year, which makes &ldquo;doesn&rsquo;t gamble&rdquo; a stricter standard than it sounds.", "how-many-people-gamble", "How many people gamble?"],
    ];

    const list = facts.map(([big, text, slug, title]) => `
      <h2>${big}</h2>
      <p>${text} Read more: <a href="/blog/${slug}.html">${title}</a></p>`).join("\n");

    return {
      title: "The Dating Year in Numbers: 12 Facts About the Dating Pool From 2026 | Out Of Pocket TV",
      description: `About ${one(sixSix)} men is 6 feet and earns six figures. ${pct(under58)} of men are under 5\u20328\u2033. Twelve numbers about the dating pool from a year of posts.`,
      h1: "The dating year in numbers",
      summary: "Twelve numbers about the dating pool from this year\u2019s posts, from 6 foot, 6 figures to cuffing season.",
      body: `      <p class="content-lede">We spent this year counting how many people actually meet the standards people ask for. The short version: a typical long list for a man in his thirties ends at about <strong>${count(longList.matchingCount)} men</strong> in the whole country, ${oneIn(longList.pct)}. Here are twelve numbers from the year, each recalculated from the same Census and CDC data the calculator uses.</p>
${list}

      <h2>How these numbers are worked out</h2>
      <p>Every figure above is recalculated for this page from the calculator&rsquo;s data, not copied from the posts it links to: the Census Bureau&rsquo;s Current Population Survey (March 2025) for age, income and marriage, the CDC for measured height, build and orientation, Pew Research for religion, and a Harris Poll for NerdWallet for gambling. The UK and Australia figures are estimates from each country&rsquo;s average height. Each linked post explains its own caveats, and <a href="/how-it-works.html">how the odds are calculated</a> has every source.</p>

      <p>If you&rsquo;ve run your own standards through the calculator, the full report ends with your own Dream Partner Wrapped.</p>
${cta("Run your own standards and see where your year ends up.")}`,
    };
  },
};

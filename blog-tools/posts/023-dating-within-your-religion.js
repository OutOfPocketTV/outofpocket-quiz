// Published 2026-12-04. See blog-tools/README.md for how posts work.
module.exports = {
  slug: "dating-within-your-religion",
  date: "2026-12-04",
  build({ run, pct, count, table, cta }) {
    const RELIGIONS = [["christian", "Christian"], ["none", "No religion"], ["muslim", "Muslim"], ["jewish", "Jewish"], ["hindu", "Hindu"], ["buddhist", "Buddhist"]];
    const young = { ageLo: 25, ageHi: 35 };

    const poolRows = RELIGIONS.map(([key, label]) => {
      const share = run({ ...young, selectedReligions: [key] });
      const men = run({ ...young, excludeMarried: true, selectedReligions: [key] });
      const women = run({ ...young, targetSex: "women", excludeMarried: true, selectedReligions: [key] });
      const menNoKids = run({ ...young, excludeMarried: true, excludeKids: true, selectedReligions: [key] });
      const womenNoKids = run({ ...young, targetSex: "women", excludeMarried: true, excludeKids: true, selectedReligions: [key] });
      return [label, pct(share.pct), count(men.matchingCount), count(women.matchingCount), `${count(menNoKids.matchingCount)} / ${count(womenNoKids.matchingCount)}`];
    });

    const ageRows = RELIGIONS.map(([key, label]) => [
      label,
      pct(run({ ageLo: 18, ageHi: 29, selectedReligions: [key] }).pct),
      pct(run({ ageLo: 30, ageHi: 49, selectedReligions: [key] }).pct),
      pct(run({ ageLo: 50, ageHi: 64, selectedReligions: [key] }).pct),
      pct(run({ ageLo: 65, ageHi: 80, selectedReligions: [key] }).pct),
    ]);

    return {
      title: "Dating Within Your Religion: How Big Is the Pool? | Out Of Pocket TV",
      description: "Among unmarried Americans aged 25 to 35, about 8.1 million men and 6.9 million women are Christian, and nearly as many have no religion. Every pool sized.",
      h1: "Dating within your religion: how big is the pool?",
      summary: "How many unmarried Christian, Muslim, Jewish, Hindu, Buddhist and non-religious men and women there are aged 25 to 35.",
      body: `      <p class="content-lede">Among unmarried Americans aged 25 to 35, about <strong>8.1 million men and 6.9 million women</strong> are Christian. Nearly as many have no religion at all: about 6.6 million men and 5.7 million women. The smaller faiths each have a pool of roughly 175,000 to 300,000 unmarried men or women in that age range.</p>

      <p>Religion is one of the standards you can set in the calculator. Here is how big each pool is for people in their late twenties and early thirties, and how the picture changes with age.</p>

      <h2>Unmarried, aged 25 to 35</h2>
      <p>Share of all U.S. adults aged 25 to 35 in each religion, the estimated number of unmarried men and women, and how many of them have never had a child (men / women):</p>
      ${table(["Religion", "Share of 25&ndash;35s", "Unmarried men", "Unmarried women", "Unmarried, no kids"], poolRows)}

      <h2>By age</h2>
      <p>Share of U.S. adults in each age group who belong to each religion:</p>
      ${table(["Religion", "18&ndash;29", "30&ndash;49", "50&ndash;64", "65&ndash;80"], ageRows)}

      <h2>What stands out</h2>
      <ul>
        <li><strong>Under 30, &ldquo;no religion&rdquo; is level with Christian.</strong> About 45% of adults aged 18 to 29 are Christian and 44% have no religion. Among those 65 and over, it&rsquo;s about 78% against 15%.</li>
        <li><strong>Muslim and Hindu Americans skew young.</strong> They make up a bigger share of adults under 30 than of those over 65, so their pools are concentrated among younger singles. Jewish Americans lean the other way.</li>
        <li><strong>A shared-faith standard is mild for some and strict for others.</strong> For a Christian or a non-religious person it keeps about half or two-fifths of the pool. For a Jewish, Muslim, Hindu or Buddhist person it keeps fewer than 1 in 50, before any other standard.</li>
        <li><strong>Small pools still mean hundreds of thousands of people.</strong> Even the smallest group here has over 100,000 unmarried, childless men or women aged 25 to 35 nationwide.</li>
      </ul>

      <h2>How these numbers are worked out</h2>
      <p>Religion comes from the Pew Research Center&rsquo;s Religious Landscape Study (2023&ndash;24, about 36,900 adults). Pew publishes religion by age but not by sex, so the calculator gives men and women the same shares at each age; the counts differ only because there are different numbers of unmarried men and women. Religion and marriage come from separate surveys and are combined as if unrelated, so if people of one faith marry earlier or later than average, the true number of unmarried members differs. The smaller groups rest on fewer survey answers and are the least precise. &ldquo;Not married&rdquo; includes divorced, widowed and separated people and isn&rsquo;t the same as single. <a href="/how-it-works.html">How the odds are calculated</a> has every source.</p>
${cta("Add your faith to the rest of your list and see your pool.")}`,
    };
  },
};

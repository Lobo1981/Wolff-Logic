// Usage: npm run new -- money-tax zorgtoeslag-2026
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [pillar, slug] = process.argv.slice(2);
const pillars = ['money-tax', 'buying-renting', 'family-pensions'];
if (!pillars.includes(pillar) || !slug) {
  console.error(`Usage: npm run new -- <${pillars.join('|')}> <url-slug>`);
  process.exit(1);
}
const out = `src/content/nl/${pillar}/${slug}.md`;
if (existsSync(out)) { console.error(`${out} already exists`); process.exit(1); }
const today = new Date().toISOString().slice(0, 10);
const tpl = readFileSync('src/content/nl/_TEMPLATE.md', 'utf8')
  .replace(/^# ──.*\n/gm, '')
  .replace(/published: .*/, `published: ${today}`);
writeFileSync(out, tpl);
console.log(`Created ${out} → https://wolfflogic.com/nl/${pillar}/${slug}/`);

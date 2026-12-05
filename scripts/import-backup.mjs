import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { statSync } from 'node:fs';
import { load } from 'cheerio/slim';
import { drafts, applyEditorial, pageSeo } from './editorial.mjs';

const backup = resolve('../wordpress-extracted');
const restore = resolve('../.wp-restore');
const domain = 'https://tigraphingcalculator.com';
const read = (name) => readFileSync(resolve(backup, name), 'utf8');
const write = (file, value) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, value);
};
const copy = (source, destination) => {
  mkdirSync(dirname(destination), { recursive: true });
  cpSync(source, destination, { recursive: true });
};
const sqlRows = (table) => read('database.sql').split(/\r?\n/)
  .filter((line) => line.startsWith('INSERT INTO `SERVMASK_PREFIX_' + table + '` VALUES '))
  .map((line) => [...line.slice(line.indexOf('VALUES (') + 8).matchAll(/'((?:\\.|[^'\\])*)'|\bNULL\b/g)]
    .map((match) => match[1]?.replace(/\\(.)/g, (_, char) => ({ n: '\n', r: '\r', t: '\t', 0: '\0', Z: '\x1a', b: '\b' })[char] ?? char)));

const meta = new Map();
for (const [, id, key, value] of sqlRows('postmeta')) {
  if (key?.startsWith('rank_math_')) meta.set(id + ':' + key, value);
}
const source = load(readFileSync(resolve(restore, 'home-reference.html'), 'utf8'));
const originalHome = source('article#post-956 .entry-content');
if (!originalHome.length) throw new Error('Missing rendered homepage body');
originalHome.find('#main_div').replaceWith('[[calculator:ti84]]');
originalHome.find('.kb-row-layout-id956_abfcdd-44').addClass('calculator-hero');
const homepageCss = ['kadence-blocks-global-variables-inline-css', 'kadence_blocks_css-inline-css', 'kadence-blocks-advancedheading-inline-css']
  .map((id) => source('#' + id).text()).join('\n');
write('public/legacy/home.css', homepageCss.replace(/[ \t]+$/gm, ''));
const blockTypes = ['rowlayout', 'column', 'image', 'iconlist', 'table', 'accordion', 'advancedheading'];
for (const type of blockTypes) {
  copy(resolve(backup, 'plugins/kadence-blocks/dist/style-blocks-' + type + '.css'), 'public/legacy/' + type + '.css');
}
const badge = '[[embed-copy]]';
const contact = '[[contact-form]]';
function clean(markup, id) {
  const $ = load(markup, {}, false);
  $('script, iframe, object, embed, form, meta, link').remove();
  $('*').each((_, element) => {
    for (const [key,value] of Object.entries(element.attribs ?? {})) {
      if (/^on/i.test(key) || (/^(href|src|action)$/i.test(key) && /^\s*javascript:/i.test(value))) $(element).removeAttr(key);
      if (['href','src','srcset','data-src','data-srcset'].includes(key)) {
        let rewritten = value.replaceAll('http://127.0.0.1:9400', '').replaceAll(domain + '/', '/');
        if (rewritten === '/ti-84-calculator/') rewritten = '/';
        if (rewritten === '/ti-84/') rewritten = '/ti-84-guide/';
        $(element).attr(key, rewritten);
      }
    }
  });
  if (id === '956') {
    const copyButton = $('button').filter((_, e) => $(e).text().trim() === 'Copy').first();
    const input = $('input').first();
    if (copyButton.length && input.length) { input.replaceWith(badge); copyButton.remove(); }
    else $('input').remove();
  }
  $('.kt-accordion-panel').each((_, e) => $(e).removeAttr('hidden').removeAttr('style').attr('class', 'faq-answer'));
  $('.kt-blocks-accordion-header').each((_, e) => $(e).replaceWith('<h3>' + $(e).text() + '</h3>'));
  return $.html();
}
function convertBlocks(markup) {
  const rowStack = [];
  return markup
    .replace(/<!-- (\/?wp:kadence\/rowlayout)(?: (\{.*?\}))? -->/g, (_match, tag, json) => {
      if (tag.startsWith('/')) return rowStack.pop() ? '</div>' : '';
      const settings = json ? JSON.parse(json) : {};
      const columns = settings.colLayout === 'row' ? 1 : Math.max(1, Math.min(6, settings.columns || 1));
      rowStack.push(true);
      const layout = ['first-row', 'last-row'].includes(settings.colLayout) && columns === 3 ? settings.colLayout : '';
      return '<div class="legacy-row" data-layout="' + layout + '" style="--columns:' + (layout ? 2 : columns) + '">';
    })
    .replace(/<!-- wp:kadence\/table(?: (\{.*?\}))? -->[\s\S]*?<!-- \/wp:kadence\/table -->/g, (table, json) => {
      const header = json && JSON.parse(json).isFirstRowHeader;
      const rows = [...table.matchAll(/<!-- wp:kadence\/table-row(?: \{.*?\})? -->([\s\S]*?)<!-- \/wp:kadence\/table-row -->/g)];
      const markup = rows.map(([, row], index) => {
        const tag = index === 0 && header ? 'th' : 'td';
        const scope = tag === 'th' ? ' scope="col"' : '';
        const cells = [...row.matchAll(/<!-- wp:kadence\/table-data(?: \{.*?\})? -->([\s\S]*?)<!-- \/wp:kadence\/table-data -->/g)];
        return '<tr>' + cells.map(([, text]) => '<' + tag + scope + '>' + text + '</' + tag + '>').join('') + '</tr>';
      });
      return rows.length ? '<div class="comparison-table" role="region" aria-label="Comparison table" tabindex="0"><table>' +
        (header ? '<thead>' + markup.shift() + '</thead>' : '') + '<tbody>' + markup.join('') + '</tbody></table></div>' : table;
    })
    .replace(/<!-- wp:kadence\/advanced-form\b[\s\S]*?-->(?:[\s\S]*?<!-- \/wp:kadence\/advanced-form -->)?/g, contact)
    .replace(/\[(ti84_calculator|ti30_calculator|graph_calculator)\]/g, (_, tool) => '[[calculator:' + ({ti84_calculator:'ti84',ti30_calculator:'ti30',graph_calculator:'graph'})[tool] + ']]')
    .replace(/<!-- \/?wp:[\s\S]*?-->/g, '');
}
const records = sqlRows('posts').filter((row) =>
  (row[7] === 'publish' && ['post', 'page'].includes(row[20])) || (row[7] === 'draft' && drafts[row[0]])
).map((row) => {
  const [id,,,, content, title, excerpt,,,,,slug] = row;
  const draft = drafts[id];
  const route = id === '956' ? '/' : '/' + (draft?.[0] || slug) + '/';
  const embedGuide = '<h1>How to Embed the TI-84 Calculator on Your Website</h1><p>Copy the iframe code and paste it into a Custom HTML block or your page template. Keep the iframe title so screen reader users know what it contains.</p>[[embed-copy]]<h2>Check the embed</h2><p>Open the page on a phone and a computer. Check that the keypad fits and that you can enter a calculation. Open the <a href="/ti-84-calc/">standalone TI-84 calculator</a> to compare the embedded view.</p>';
  let html = clean(id === '956' ? originalHome.html() ?? '' : id === '1214' ? embedGuide : convertBlocks(content), id);
  if (draft && id !== '1214') {
    const draftBody = load(html, {}, false);
    draftBody('h1').first().text(draft[1]);
    if (['23', '216', '451'].includes(id)) {
      draftBody.root().contents().filter((_, node) => node.type === 'text' && /\[\[calculator:/.test(node.data)).remove();
      html = draftBody.html().replace(/\[\[calculator:[^\]]+\]\]/g, '');
    } else html = draftBody.html();
  }
  const body = load(html, {}, false);
  const description = meta.get(id + ':rank_math_description') || excerpt ||
    body('p').map((_, el) => body(el).text().trim()).get().find((p) => p.length > 65)?.slice(0, 155) ||
    'Explore ' + title + ' on TI Graphing Calculator.';
  const seoTitle = meta.get(id + ':rank_math_title');
  const image = body('img').first().attr('src');
  const record = { id, title, route, type: row[20], description: description.replace(/%[^%]+%/g, '').trim(),
    seoTitle: seoTitle?.includes('%') ? title + ' | TI Graphing Calculator' : seoTitle || title + ' | TI Graphing Calculator', image, html };
  return record;
});
mkdirSync('public/wp-content', { recursive: true });
cpSync(resolve(backup, 'uploads'), 'public/wp-content/uploads', {
  recursive: true,
  filter: (file) => statSync(file).isDirectory() || /\.(?:avif|gif|ico|jpe?g|png|svg|webp)$/i.test(file),
});
const vendor = 'public/calculator-vendor';
copy(resolve(backup, 'plugins/ti84-calculator/assets'), vendor);
const core = resolve(restore, 'core/wordpress/wp-includes/js/jquery');
for (const script of ['jquery.min.js', 'ui/core.min.js', 'ui/mouse.min.js', 'ui/draggable.min.js']) {
  const source = resolve(core, script);
  if (!existsSync(source)) throw new Error('Missing ' + source);
  copy(source, vendor + '/' + script.replace('ui/', 'jquery-ui-'));
}
console.log('Imported ' + records.length + ' published pages and posts from the backup.');
write('src/content/pages.json', JSON.stringify(records.map(applyEditorial), null, 2) + '\n');
write('src/content/index-seo.json', JSON.stringify({
  blog: pageSeo('/blog/', 'Calculator Blog', ''),
  guide: pageSeo('/ti-84-guide/', 'TI-84 Guide', ''),
}, null, 2) + '\n');

import { existsSync } from 'node:fs';
import { load } from 'cheerio/slim';

export const drafts = {
  23: ['ti-84-calculator-guide', 'TI-84 Calculator Guide: Models, Keys and Everyday Uses', 'Learn what the TI-84 can do, how its models differ, and which keys and menus to practice first'],
  216: ['ti-30-calculator-models', 'TI-30 Calculator Models: TI-30X IIS vs TI-30XS MultiView', 'Compare TI-30X IIS and TI-30XS MultiView features, displays and everyday uses before choosing a model'],
  286: ['ti-84-plus-ce-calculator-errors', 'TI-84 Plus CE Error Messages and How to Fix Them', 'Diagnose common TI-84 Plus CE errors, including syntax, domain and window issues'],
  307: ['how-to-restart-a-ti-84-calculator', 'How to Restart a TI-84 Without Losing Your Work', 'Learn how to restart a frozen TI-84, when to reset it, and what to save before clearing calculator memory'],
  323: ['how-to-calculate-derivatives-on-ti-84', 'How to Calculate Derivatives on a TI-84 Calculator', 'Find a numerical derivative on a TI-84 with nDeriv, enter the function and evaluation point, and check the result'],
  344: ['how-to-calculate-irr-on-ti-84', 'How to Calculate IRR on a TI-84 Plus Calculator', 'Enter a cash flow series on a TI-84 Plus, use the finance menu to calculate IRR, and interpret the result'],
  401: ['how-to-calculate-p-value-on-ti-84', 'How to Calculate a P-Value on a TI-84 Calculator', 'Find a p-value on a TI-84 by choosing the right test or distribution and checking the tail direction'],
  451: ['online-graphing-calculator-guide', 'Online Graphing Calculator Guide: Plot and Read Graphs', 'Learn how online graphing tools plot equations and how to read intercepts, adjust the window and compare curves'],
  476: ['how-to-calculate-test-statistic-on-ti-84', 'How to Calculate a Test Statistic on a TI-84', 'Use the TI-84 statistics menu to calculate a test statistic, choose appropriate inputs, and interpret the output'],
  539: ['how-to-convert-decimal-to-fraction-on-ti-84', 'How to Convert a Decimal to a Fraction on a TI-84', 'Convert decimal results to fractions on a TI-84 and check how the calculator handles rounding and exact values'],
  561: ['how-to-delete-a-program-from-a-ti-84-calculator', 'How to Delete a Program From a TI-84 Calculator', 'Locate stored programs in the TI-84 memory menu and delete the right item while keeping other programs intact'],
  571: ['how-to-do-a-fraction-on-a-ti-84-plus', 'How to Enter and Calculate Fractions on a TI-84 Plus', 'Enter fractions on a TI-84 Plus, perform arithmetic and switch between fractional and decimal results'],
  587: ['absolute-value-on-ti-84-calculator', 'How to Find Absolute Value on a TI-84 Calculator', 'Find the absolute value command on a TI-84 and learn how to evaluate and graph absolute value expressions'],
  602: ['how-to-do-factorials-on-a-ti-84-calculator', 'How to Calculate Factorials on a TI-84 Calculator', 'Find the factorial command in the TI-84 probability menu and use it to calculate factorials with examples'],
  615: ['how-to-find-standard-deviation-on-a-ti-84-calculator', 'How to Find Standard Deviation on a TI-84 Calculator', 'Enter data in a TI-84 list, run one-variable statistics, and tell sample standard deviation from population standard deviation'],
  627: ['how-to-find-variance-on-ti-84', 'How to Calculate Variance on a TI-84 Calculator', 'Find variance on a TI-84 using one-variable statistics, then square the correct sample or population standard deviation'],
  725: ['setting-up-calculator-modes-on-ti-84', 'How to Set Calculator Modes on a TI-84 Plus or CE', 'Set angle units, number formatting and display options on a TI-84 and check the mode before solving a problem'],
  1214: ['embed-ti-84-calculator', 'How to Embed the TI-84 Calculator on Your Website', 'Add an interactive TI-84 calculator to a website with the copyable embed code and check the result on mobile'],
};

const titleEndings = ['', ' | Online Guide', ' | TI Calculator', ' | TI Graphing Calculator',
  ': Step by Step', ': A Practical Guide', ': A Quick Guide', ' With Examples', ' and Examples',
  ' for Students', ' and Tips', ' Explained', ' Online', ' Guide', ': A Guide', ' With Tips', ': Key Steps',
  ...['Online Tools and Guides', 'Free Math Tools and Guides', 'Graphing and Scientific Tools',
    'Calculator Guides and Tutorials', 'Free Calculator Tools and Guides', 'Online Calculators and Math Guides',
    'TI-84, TI-30 and Graphing Tools', 'TI-84, TI-30 and Free Graphing Tools', 'Help for Calculator Users',
    'Information for Calculator Users', 'Resources for Students and Teachers', 'Tools for Homework and Study',
    'Calculator Resources and Help', 'Help, Guides and Calculator Tools', 'Calculator Tools and User Guides',
    'TI Graphing Calculator Website', 'TI Graphing Calculator Information'].map((end) => ' | ' + end)];
const summaries = {
  '/': 'Use the TI-84 Plus CE calculator online to enter expressions, plot functions, and practice statistics with the familiar keypad',
  '/ti-30-calculator/': 'Use the TI-30XS MultiView online to calculate fractions, powers, logarithms, and trigonometric values with a scientific keypad',
  '/graphing-calculator/': 'Plot functions online, adjust the graph window, and explore equations such as quadratics and trigonometric functions',
  '/ti-calculators-online/': 'Choose the TI-84 graphing calculator, TI-30 scientific calculator, or online graph plotter for your next math problem',
  '/contact-us/': 'Contact TI Graphing Calculator with a question about a calculator, a correction to a tutorial, or feedback about the site',
  '/about-us/': 'Learn why TI Graphing Calculator provides free browser-based tools and tutorials for students, teachers, and professionals',
  '/privacy-policy/': 'Read how TI Graphing Calculator handles personal data, cookies, outside services, and privacy requests when you use the site',
  '/terms-and-conditions/': 'Read the terms for using TI Graphing Calculator, including educational use, accuracy limitations, and third-party links',
  '/disclaimer/': 'Read the educational-use disclaimer, learn about the site’s independence from calculator brands, and see how to verify your results',
  '/ti-84-calc/': 'Open the standalone TI-84 calculator with its keypad and display in your browser, or use the page as the target of a website embed',
  '/calculate-linear-regression/': 'Enter paired data in TI-84 lists, fit a regression line, and interpret the slope and intercept using a worked example',
  '/how-to-calculate-residual-on-ti-84/': 'Calculate residuals on a TI-84 by subtracting predicted values from observed data and use them to check how a regression model fits',
  '/correlation-coefficient/': 'Enable diagnostics, enter paired data, and calculate the correlation coefficient on a TI-84 to interpret a linear relationship',
  '/find-zero-of-a-function/': 'Find a zero of a function on a TI-84 by graphing it, bracketing the intercept, and checking the approximate solution',
  '/how-to-graph-inequalities-on-ti-84/': 'Learn to graph inequalities on the TI-84 Plus CE and interpret shaded solution regions, boundary lines, and intersections',
  '/how-to-graph-on-a-ti-84-plus/': 'Enter a function, adjust the viewing window, and trace the curve on a TI-84 Plus using the built-in graphing menus',
  '/how-to-solve-matrix-on-ti-84/': 'Enter and edit matrices on a TI-84 and use the matrix menus for determinants, inverses, and systems of linear equations',
  '/ti-84-plus-ce-keyboard/': 'Learn what the TI-84 Plus CE keys do, including graphing, editing, math menus, and shortcuts accessed with the second key',
  '/ti-84-plus-ce-graphing-calculator/': 'Explore TI-84 Plus CE graphing, statistics, apps, and calculator controls with a guide to practical classroom uses',
  '/blog/': 'Browse tutorials for TI-84, TI-30, and online graphing tools with guides on math, calculator settings, and common errors',
  '/ti-84-guide/': 'Find TI-84 guides organized around graphing, statistics, calculator settings, and common classroom calculations',
};
const handTitles = {
  '/': 'Free TI-84 Calculator Online for Graphing, Math and Science',
  '/ti-30-calculator/': 'Free TI-30XS MultiView Scientific Calculator Online Tool',
  '/graphing-calculator/': 'Free Online Graphing Calculator for Functions and Equations',
  '/contact-us/': 'Contact TI Graphing Calculator for Help, Feedback and Support',
  '/privacy-policy/': 'Privacy Policy for the TI Graphing Calculator Online Tools',
  '/disclaimer/': 'Educational Use Disclaimer for TI Graphing Calculator Tools',
  '/blog/': 'Calculator Blog: TI-84, TI-30 and Online Graphing Tutorials',
  '/ti-84-guide/': 'TI-84 Guide for Graphing, Statistics and Calculator Settings',
};
const descriptionEndings = [
  'with practical examples you can follow while using the calculator.',
  'with clear steps and examples you can check as you work.',
  'with a step-by-step walkthrough and tips for checking your answer.',
  'with practical steps, common questions, and helpful examples.',
  'with steps you can follow and examples to check your results.',
  'with simple explanations and practical examples for your next problem.',
  'with examples and tips for checking your work as you go.',
  'with hands-on tips for checking your work and avoiding common mistakes.',
  'in this practical reference for students, teachers, and everyday calculator users.',
  'with clear instructions and related calculator resources.',
  'using practical examples, helpful context, and clear step-by-step instructions.',
  'with guidance for common tasks and examples that are easy to check.',
  'and see how the steps apply to common classroom and homework problems.',
  'with a worked example and tips to help you verify the result.',
  'with clear explanations, related guides, and examples to practice.',
  'on a phone, tablet, or computer from the TI Graphing Calculator site.',
];

function fitTitle(input) {
  const words = input.replace(/ \| TI Graphing Calculator$/, '').split(/\s+/);
  for (let n = words.length; n >= 1; n--) {
    const stem = words.slice(0, n).join(' ').replace(/[,:-]$/, '');
    const candidates = titleEndings.flatMap((end) => ['', ' Online', ' and Help', ' for Students', ' and Information',
      ' for Your Classroom', ' and Study Resources', ' and Support Resources'].map((extra) => stem + end + extra));
    const match = candidates.find((title) => title.length >= 58 && title.length <= 60);
    if (match) return match;
  }
  throw new Error('No SEO title fits ' + input);
}

function fitDescription(input) {
  const plain = input.replace(/\s+/g, ' ').trim();
  if (plain.length >= 158 && plain.length <= 160 && /[.!?]$/.test(plain)) return plain;
  const first = plain.replace(/[.!?]$/, '') + '. ';
  const sentences = ['Use the examples to check your work.', 'Follow the steps at your own pace.', 'Practice the steps on your calculator.'];
  for (const start of ['Read', 'Browse', 'Find', 'Open', 'See', 'Explore', 'Review', 'Check']) {
    for (const object of ['related guides', 'the full guide', 'the examples', 'helpful examples', 'step-by-step examples', 'the calculator resources', 'our online calculator tools', 'related calculator tutorials', 'the other calculator guides']) {
      for (const tail of ['', ' online', ' on the site', ' as you work', ' at your own pace', ' for more detail', ' for more examples', ' for more information', ' and check your work', ' for practical help with calculator questions', ' for step-by-step help with related calculator tasks']) {
        sentences.push(start + ' ' + object + tail + '.');
      }
    }
  }
  const complete = sentences.map((end) => first + end).find((value) => value.length >= 158 && value.length <= 160);
  if (complete) return complete;
  const words = plain.replace(/[.!?]$/, '').split(' ');
  for (let n = words.length; n >= 3; n--) {
    const stem = words.slice(0, n).join(' ').replace(/[,:;-]$/, '');
    for (const ending of descriptionEndings) {
      for (const connector of [' ', '. Explore ', '. Get help ', '. Learn more ']) {
        const candidate = stem + connector + ending;
        if (candidate.length >= 158 && candidate.length <= 160) return candidate;
      }
    }
  }
  for (let n = words.length; n >= 3; n--) {
    for (const extra of [' calculator tools', ' online calculator tools', ' free online calculator tools', ' practical calculator guides']) {
      for (const ending of descriptionEndings) {
        const candidate = words.slice(0, n).join(' ').replace(/[,:;-]$/, '') + '. Explore our' + extra + ' ' + ending;
        if (candidate.length >= 158 && candidate.length <= 160) return candidate;
      }
    }
  }
  throw new Error('No SEO description fits ' + input.slice(0, 60));
}

export function pageSeo(route, title, description) {
  const preferred = handTitles[route] || title;
  return { seoTitle: preferred.length >= 58 && preferred.length <= 60 ? preferred : fitTitle(preferred),
    description: fitDescription(summaries[route] || description) };
}

export function applyEditorial(record) {
  const $ = load(record.html, {}, false);
  $('.legacy-row > .wp-block-kadence-column').each((_, element) => {
    if (!$(element).text().trim() && !$(element).find('img, table, input, button, svg').length) $(element).remove();
  });
  $('.legacy-row').each((_, row) => {
    if ($(row).children().length === 1) $(row).attr('style', '--columns:1');
  });
  if (record.route === '/graphing-calculator/') {
    $('.legacy-row').attr('data-layout', '').attr('style', '--columns:1');
    $('h1').first().text('Online Graphing Calculator');
    $('h2,h3,p,li').each((_, element) => {
      const entry = $(element);
      const text = entry.text().trim();
      if (text === 'What Is an Graphing Calculator Online ?') entry.text('What is an online graphing calculator?');
      if (text.startsWith('With graphing calculator you can really see')) entry.text('Enter a function of x to see its graph. Use the numbered axes and viewing window to read coordinates, then zoom in to inspect an intercept.');
      if (text.startsWith('Drinking a simple line')) entry.text('Start with a line such as y = 2x + 1, or try y = x^2 and y = sin(x).');
      if (/^(Multiple functions:|Multiple graphs at once:)/i.test(text)) entry.text('Compare functions by plotting them one at a time in the same viewing window.');
      if (/^(Interactive features include pan|Interactive tools:)/i.test(text)) entry.text('Use the zoom controls to inspect the curve, and Reset to return to the original window.');
      if (text === 'Table 1: Online vs Handheld Graphing Calc') entry.text('Online vs. handheld graphing calculators');
      if (text.startsWith('Start your favorite calculator')) entry.text('Start with the Equation field above. Type an expression in x, such as x^2 - 4.');
      if (text.startsWith('To navigate the graph')) entry.text('Use Zoom in and Zoom out to change the visible range. The numbered axes update as you zoom.');
      if (text.startsWith('Best Free Graphing Display Calculator Online Tools')) entry.text('Other online graphing tools');
      if (text.startsWith('Does a grading calculator')) entry.text('Does this graphing calculator solve equations automatically?');
      if (text.startsWith('Does a diagonal calculator')) entry.text('Does the graphing calculator work on mobile?');
    });
    $('.wp-block-kadence-pane').each((_, pane) => {
      const question = $(pane).find('.kt-accordion-header-wrap').text().trim();
      if (question === 'Does this graphing calculator solve equations automatically?') {
        $(pane).find('.faq-answer').first().html('<p>The built-in plotter draws one function at a time. To estimate a root, look for an x-axis crossing and zoom in. Use the <a href="/find-zero-of-a-function/">TI-84 zero function guide</a> when you need a numerical estimate from the calculator.</p>');
      }
    });
  }
  $('img').each((_, element) => {
    const image = $(element);
    const source = image.attr('src') ?? '';
    const pathname = new URL(source, 'https://tigraphingcalculator.com').pathname;
    if (!pathname.endsWith('.webp')) throw new Error('Editorial image needs WebP: ' + pathname);
    if (!existsSync('public' + pathname)) throw new Error('Missing editorial image: ' + pathname);
    const label = pathname.split('/').at(-1).replace(/(?:-\d+x\d+)?\.webp$/, '').replaceAll('-', ' ')
      .replace(/\bti ?84\b/gi, 'TI-84').replace(/\bti ?30\b/gi, 'TI-30');
    const alt = image.attr('alt')?.trim() || label.charAt(0).toUpperCase() + label.slice(1);
    image.attr('alt', alt);
    if (!image.attr('title')) image.attr('title', alt);
    if (!image.attr('loading')) image.attr('loading', 'lazy');
  });
  const draft = drafts[record.id];
  const plainTitle = load(draft?.[1] || record.title).text();
  const text = draft?.[2] || record.description;
  const faq = $('.wp-block-kadence-pane').toArray().flatMap((pane) => {
    const question = $(pane).find('.kt-accordion-header-wrap').first().text().trim();
    const answer = $(pane).find('.faq-answer, .kt-accordion-panel').first().text().replace(/\s+/g, ' ').trim();
    return question && answer ? [{ question, answer }] : [];
  });
  return { ...record, title: plainTitle, ...pageSeo(record.route, plainTitle, text), html: $.html(), ...(faq.length ? { faq } : {}) };
}

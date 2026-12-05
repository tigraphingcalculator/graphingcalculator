import type { ContentPage } from '../lib/content';

interface Lesson {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  html: string;
}

const lessons: Lesson[] = [
  {
    slug: 'normal-distribution-on-ti-84',
    title: 'Normal Distribution on TI-84',
    seoTitle: 'Normal Distribution on TI-84: normalcdf, normalpdf, invNorm',
    description: 'Use normalcdf, normalpdf, and invNorm on a TI-84. See which command gives a probability, density, or cutoff, and check each result with a clear worked example.',
    html: `
<p>Use <code>normalcdf</code> for the probability between two values, <code>normalpdf</code> for the height of the curve at one value, and <code>invNorm</code> for the cutoff that leaves a given probability below it. Open these commands with <kbd>2nd</kbd> → <kbd>VARS</kbd> (DISTR).</p>
<h2>Find an area with normalcdf</h2>
<p>For a standard normal distribution, enter <code>normalcdf(-1,1,0,1)</code>. The result is about <strong>0.6827</strong>, or 68.27% between one standard deviation below and one above the mean.</p>
<p>The four inputs are lower bound, upper bound, mean μ, and standard deviation σ. For the probability below 80 when μ = 70 and σ = 10, enter <code>normalcdf(-1E99,80,70,10)</code>. Expect about <strong>0.8413</strong>. The very negative bound approximates negative infinity. Use the calculator’s negative key for negative numbers.</p>
<h2>Find a percentile with invNorm</h2>
<p>Enter <code>invNorm(0.95,70,10)</code> to find the 95th percentile. The result is about <strong>86.45</strong>. If your wizard offers a tail option, choose LEFT for this example. An upper-tail probability of 5% is equivalent to 95% to the left.</p>
<h2>Read a curve height with normalpdf</h2>
<p><code>normalpdf(70,70,10)</code> gives about <strong>0.03989</strong>. That is the curve’s height at the mean. For a probability across an interval, use <code>normalcdf</code>.</p>
<p>For discrete counts, use the <a href="/binomial-probability-on-ti-84/">TI-84 binomial probability guide</a>. For a hypothesis test, see <a href="/how-to-calculate-p-value-on-ti-84/">how to find a p-value</a>.</p>
<p>Reference <a href="https://education.ti.com/html/eguides/graphing/84Plus/PDFs/TI-84-Plus-guidebook_EN.pdf#page=250">TI-84 Plus distribution commands</a>.</p>`,
  },
  {
    slug: 'confidence-interval-on-ti-84',
    title: 'Confidence Intervals on TI-84',
    seoTitle: 'Confidence Interval on TI-84: TInterval and ZInterval Guide',
    description: 'Build a confidence interval for a mean on a TI-84 using TInterval or ZInterval. Follow a worked example and learn how to interpret both endpoints in practice.',
    html: `
<p>On the TI-84, choose <code>TInterval</code> to estimate a population mean when you have the sample standard deviation <var>Sx</var>. Use <code>ZInterval</code> when the population standard deviation <var>σ</var> is known. Both commands are under <kbd>STAT</kbd> → <kbd>TESTS</kbd>.</p>
<h2>Example with TInterval and sample statistics</h2>
<p>Suppose 16 independent measurements have mean 12 and sample standard deviation 2. Find a 95% confidence interval for the population mean.</p>
<ol>
<li>Open <code>TInterval</code> and choose <strong>Stats</strong>.</li>
<li>Enter <var>x̄</var> = 12, <var>Sx</var> = 2, <var>n</var> = 16, and <strong>C-Level</strong> = 0.95.</li>
<li>Select <strong>Calculate</strong>. The interval is about <strong>(10.934, 13.066)</strong>.</li>
</ol>
<p>The center is 12. The standard error is <code>2/√16 = 0.5</code>. With 15 degrees of freedom, the 95% critical value is about 2.131, giving a margin of error of about 1.066.</p>
<h2>Enter a list or use ZInterval</h2>
<p>If you have raw observations, enter them in a list through <kbd>STAT</kbd> → <kbd>Edit</kbd>. In <code>TInterval</code>, choose <strong>Data</strong>, select that list, and use frequency 1 unless each observation represents a count.</p>
<p>If 2 is the known population standard deviation, enter it as σ in <code>ZInterval</code>. With the same mean, sample size, and confidence level, the interval is about <strong>(11.020, 12.980)</strong>.</p>
<h2>Use 1-PropZInt for a proportion</h2>
<p>For a sample proportion, choose <code>1-PropZInt</code> under STAT → TESTS. If 54 of 100 observations are successes, enter <var>x</var> = 54, <var>n</var> = 100, and C-Level = 0.95. The result is about <strong>(0.442, 0.638)</strong>. This normal approximation needs enough successes and failures. Enter the count 54 in the first field.</p>
<p>For the t interval above, a small sample calls for a reasonable normal-population assumption and no strong outliers. A 95% confidence level describes the long-run success rate of the method. If you need <var>Sx</var> first, see <a href="/how-to-find-standard-deviation-on-a-ti-84-calculator/">how to calculate sample standard deviation</a>.</p>
<p>Reference <a href="https://education.ti.com/html/eguides/graphing/84Plus/PDFs/TI-84-Plus-guidebook_EN.pdf">TI-84 Plus guidebook, inferential statistics</a>.</p>`,
  },
  {
    slug: 'stat-plots-on-ti-84',
    title: 'Statistical Plots on TI-84',
    seoTitle: 'TI-84 Stat Plots: Scatter Plot, Histogram and Box Plot Guide',
    description: 'Create a scatter plot, histogram or box plot on a TI-84. Set your data lists, use ZoomStat, and check each plot with small worked examples and expected results.',
    html: `
<p>Enter your data in <kbd>STAT</kbd> → <kbd>Edit</kbd>, choose a plot type under <kbd>2nd</kbd> → <kbd>Y=</kbd> (STAT PLOT), and use <kbd>ZOOM</kbd> → <kbd>ZoomStat</kbd> to fit the data. A scatter plot uses two paired lists. Histograms and box plots use one data list.</p>
<h2>Scatter plot from two lists</h2>
<ol>
<li>Enter <code>1, 2, 3, 4</code> in L1 and <code>3, 5, 7, 9</code> in L2. Each row forms one pair.</li>
<li>Open <strong>Plot1</strong>, turn it <strong>On</strong>, and choose the scatter plot icon. Set Xlist to L1 and Ylist to L2.</li>
<li>Choose <strong>ZoomStat</strong>. You should see four points from <code>(1,3)</code> to <code>(4,9)</code>.</li>
</ol>
<p>These points lie on <code>y = 2x + 1</code>. The <a href="/calculate-linear-regression/">linear regression walkthrough</a> shows how to obtain that equation from the lists.</p>
<h2>Histogram and box plot from one list</h2>
<p>Try <code>1, 1, 2, 2, 3, 4, 5</code> in L1. Select the histogram icon, set Xlist to L1 and Freq to 1, then choose ZoomStat. To use width-one bins beginning at 1, set Xmin to 1, Xmax to 6, and Xscl to 1 in WINDOW. TRACE should show counts of <strong>2, 2, 1, 1, 1</strong> across those bins.</p>
<p>Switch Plot1 to the regular box plot and use ZoomStat again. The five-number summary is <strong>1, 1, 2, 4, 5</strong>. Use TRACE to read the labeled values. The modified box plot marks outliers separately.</p>
<p>If you get an invalid dimension error, make sure both scatter lists have the same number of values and turn off any unused plots. See <a href="/ti-84-plus-ce-calculator-errors/">TI-84 error fixes</a> for more checks.</p>
<p>Reference <a href="https://education.ti.com/en/customer-support/knowledge-base/ti-83-84-plus-family/product-usage/34494">official scatter plot setup</a>.</p>`,
  },
  {
    slug: 'table-of-values-on-ti-84',
    title: 'Table of Values on TI-84',
    seoTitle: 'How to Make a Table of Values on a TI-84 Graphing Calculator',
    description: 'Make a table of values on a TI-84 with Y=, TBLSET, and TABLE. Set the starting x-value and step size, enter custom values, and verify your own results by hand.',
    html: `
<p>Enter a function in <kbd>Y=</kbd>, set up the x-values with <kbd>2nd</kbd> → <kbd>WINDOW</kbd> (TBLSET), then open <kbd>2nd</kbd> → <kbd>GRAPH</kbd> (TABLE). The x-column holds your inputs, and the Y1 column holds the corresponding results.</p>
<h2>Generate values automatically</h2>
<ol>
<li>Enter <code>2X−3</code> in Y1.</li>
<li>In TBLSET, set <strong>TblStart</strong> to −1 and <strong>ΔTbl</strong> to 1. Set <strong>Indpnt</strong> and <strong>Depend</strong> to Auto.</li>
<li>Open TABLE and read the first four rows.</li>
</ol>
<table><caption>Expected values for y = 2x − 3</caption><thead><tr><th scope="col">x</th><th scope="col">Y1</th></tr></thead><tbody><tr><td>−1</td><td>−5</td></tr><tr><td>0</td><td>−3</td></tr><tr><td>1</td><td>−1</td></tr><tr><td>2</td><td>1</td></tr></tbody></table>
<h2>Enter your own x-values</h2>
<p>Change <strong>Indpnt</strong> to Ask and leave <strong>Depend</strong> on Auto. Open TABLE, select a cell in the x-column, type <code>1.5</code>, and press <kbd>ENTER</kbd>. Y1 should be <strong>0</strong>. This method is useful when the inputs do not follow a fixed step.</p>
<p>If the x-column is empty, check whether Indpnt is set to Ask. If the y-cells are blank, check Depend and confirm that Y1 is enabled. To switch to a picture of the same function, follow the <a href="/how-to-graph-on-a-ti-84-plus/">TI-84 graphing walkthrough</a>.</p>
<p>Reference <a href="https://education.ti.com/en/customer-support/knowledge-base/ti-83-84-plus-family/product-usage/34427">TI-84 table settings</a>.</p>`,
  },
  {
    slug: 'binomial-probability-on-ti-84',
    title: 'Binomial Probability on TI-84',
    seoTitle: 'Binomial Probability on TI-84: binompdf and binomcdf Guide',
    description: 'Use binompdf for exactly k successes and binomcdf for at most k successes on a TI-84. Follow a worked example and see how to handle common at-least questions.',
    html: `
<p>Use <code>binompdf(n,p,k)</code> for exactly <var>k</var> successes and <code>binomcdf(n,p,k)</code> for at most <var>k</var> successes. Both are in <kbd>2nd</kbd> → <kbd>VARS</kbd> (DISTR). Use them when there are a fixed number of independent trials and the same success probability on each trial.</p>
<h2>Example with 10 trials and a 30% chance of success</h2>
<table><caption>Three questions about the same experiment</caption><thead><tr><th scope="col">Question</th><th scope="col">Enter on the TI-84</th><th scope="col">Result</th></tr></thead><tbody>
<tr><td>Exactly three successes</td><td><code>binompdf(10,0.3,3)</code></td><td>0.26683</td></tr>
<tr><td>At most two successes</td><td><code>binomcdf(10,0.3,2)</code></td><td>0.38278</td></tr>
<tr><td>At least three successes</td><td><code>1−binomcdf(10,0.3,2)</code></td><td>0.61722</td></tr></tbody></table>
<p>In the wizard, enter 10 for <strong>trials</strong>, 0.3 for <strong>p</strong>, and the count in the last field. Choose Paste if shown, then press <kbd>ENTER</kbd> to evaluate.</p>
<h2>Handle inclusive bounds</h2>
<p>To see how the binomial formula counts possible arrangements, review <a href="/how-to-do-factorials-on-a-ti-84-calculator/">how to enter a factorial on the TI-84</a>. Use the distribution commands below to compute the probability directly.</p>
<p>At least three includes three, so subtract the probability of zero through two. For three through five inclusive, subtract <code>binomcdf(10,0.3,2)</code> from <code>binomcdf(10,0.3,5)</code>. Enter 0.3 for a 30% chance. The probability field takes values from 0 to 1.</p>
<p>For a measurement that follows a continuous normal distribution, see the <a href="/normal-distribution-on-ti-84/">normal distribution commands</a>.</p>
<p>Reference <a href="https://education.ti.com/html/eguides/graphing/84Plus/PDFs/TI-84-Plus-guidebook_EN.pdf">TI-84 Plus guidebook, distribution functions</a>.</p>`,
  },
  {
    slug: 'log-base-on-ti-84',
    title: 'How to Enter a Logarithm of Any Base on TI-84',
    seoTitle: 'How to Enter a Logarithm of Any Base on a TI-84 Calculator',
    description: 'Calculate a logarithm with any valid base on a TI-84 using logBASE or change of base. Try log₂ of 32 and learn when to use LOG or LN to verify the exact answer.',
    html: `
<p>Use <code>logBASE</code> from the <kbd>MATH</kbd> menu on a TI-84 model that has it. If your model lacks the command, enter <code>log(number)/log(base)</code>. Both methods give <strong>5</strong> for log₂(32).</p>
<h2>Use the logBASE template</h2>
<ol>
<li>Press <kbd>MATH</kbd> and scroll to <strong>logBASE</strong>.</li>
<li>Enter <code>2</code> in the base slot and <code>32</code> in the main slot. Move between the fields using the arrow keys.</li>
<li>Press <kbd>ENTER</kbd>. Check the result by raising 2 to the fifth power.</li>
</ol>
<h2>Use the change-of-base formula</h2>
<p>On the home screen, enter <code>log(32)/log(2)</code> and press <kbd>ENTER</kbd>. You can also use <code>ln(32)/ln(2)</code>. Use the same logarithm in both parts. <kbd>LOG</kbd> is base 10 and <kbd>LN</kbd> is base <var>e</var>.</p>
<p>In real-number mode, the argument must be positive. The base must also be positive and cannot equal 1. If the calculator reports a domain error, check those inputs before changing modes. See the <a href="/ti-84-plus-ce-calculator-errors/">TI-84 error guide</a> for other causes.</p>
<p>Reference <a href="https://education.ti.com/en/guidebook/details/en/3BBF042421644CE2AF713484B03A8B11/ti-84-plus-ce">TI-84 Plus CE guidebooks and reference</a>.</p>`,
  },
  {
    slug: 'ti-30xs-multiview-quick-start',
    title: 'TI-30XS MultiView Quick Start',
    seoTitle: 'TI-30XS MultiView Quick Start: Fractions, Modes, and Tables',
    description: 'Learn the TI-30XS MultiView keypad with examples for fractions, degree and radian modes, function tables, and statistics. Check each result on your own keypad.',
    html: `
<p>Start with <kbd>MODE</kbd> to check the angle units and display settings, then try one example at a time. These steps are for the <a href="/ti-30-calculator/">TI-30XS MultiView scientific calculator</a>.</p>
<h2>Enter a fraction and switch the answer format</h2>
<p>In MathPrint mode, use the fraction key and the arrow keys to enter <code>3/4 + 1/8</code>. Press <kbd>ENTER</kbd> to get <strong>7/8</strong>. Use the answer-toggle key marked with opposing arrows to show <strong>0.875</strong>. Classic mode uses a different entry layout, so check the mode if the template looks unfamiliar.</p>
<h2>Check angles and number notation</h2>
<p>For degree inputs, open <kbd>MODE</kbd>, select <strong>DEG</strong>, and confirm with <kbd>ENTER</kbd>. Return to the calculation screen and try <code>sin(30)</code>. The expected result is <strong>0.5</strong>. Use RAD for radian inputs such as <code>sin(π/6)</code>. NORM, SCI, and ENG control number notation independently of the angle setting.</p>
<h2>Make a function table</h2>
<p>Press <kbd>TABLE</kbd>, enter <code>3x+2</code>, and press <kbd>ENTER</kbd>. Set Start to 0, Step to 1, and choose Auto. For x = 0, 1, and 2, the results should be <strong>2, 5, and 8</strong>. Choose Ask-x when you want to enter individual values.</p>
<h2>Find the mean of a list</h2>
<p>Enter <code>2, 4, 6, 8</code> in L1 through <kbd>DATA</kbd>. Open <kbd>2nd</kbd> → <kbd>DATA</kbd> (STAT), choose <strong>1-Var Stats</strong>, and select L1 with frequency 1. Check that <var>n</var> is 4 and <var>x̄</var> is <strong>5</strong>.</p>
<p>For differences between this model and the TI-30X IIS, see the <a href="/ti-30-calculator-models/">TI-30 model comparison</a>.</p>
<p>References <a href="https://education.ti.com/html/eguides/scientifics/TI-30XS-MultiView/EN/Content/EG_30XSMV/M_GetStart/GS_AnsTog.HTML">answer toggle</a> and <a href="https://education.ti.com/html/eguides/scientifics/TI-30XS-MultiView/EN/Content/EG_30XSMV/M_MathTools/MT_FuncTbl.HTML">function table</a>.</p>`,
  },
  {
    slug: 'definite-integral-on-ti-84',
    title: 'Definite Integrals on TI-84',
    seoTitle: 'How to Calculate a Definite Integral on a TI-84 Calculator',
    description: 'Calculate a definite integral on a TI-84 with fnInt or the graph CALC menu. Enter bounds correctly and check a simple worked example for area and signed values.',
    html: `
<p>To approximate a definite integral on a TI-84, choose <code>fnInt</code> in the <kbd>MATH</kbd> menu and enter the function, variable, and bounds. For the integral of x² from 0 to 3, the calculator should return <strong>9</strong>.</p>
<h2>Enter the integral from the home screen</h2>
<ol>
<li>Open <kbd>MATH</kbd> and select <code>fnInt</code>. In line-entry mode, enter <code>fnInt(X^2,X,0,3)</code>.</li>
<li>If you see an integral template, enter 0 and 3 for the lower and upper bounds, <code>X^2</code> for the integrand, and X for the variable.</li>
<li>Press <kbd>ENTER</kbd>. Check by evaluating <code>x³/3</code> at 3 and at 0. The difference is 9.</li>
</ol>
<h2>Use the graph to see the interval</h2>
<p>Enter <code>X^2</code> in Y1 and graph it. Press <kbd>2nd</kbd> → <kbd>TRACE</kbd> (CALC), choose the integral option, and confirm 0 and 3 at the lower- and upper-limit prompts. Adjust the window so both bounds are visible if needed.</p>
<p>A definite integral is signed. For example, integrating <code>X</code> from −2 to 2 gives 0 because the parts below and above the x-axis cancel. For total area, split the integral at the zero and add the magnitudes. The calculator returns a numerical result for given bounds. For a slope at a point, use the <a href="/how-to-calculate-derivatives-on-ti-84/">TI-84 derivative guide</a>.</p>
<p>Reference <a href="https://education.ti.com/html/eguides/graphing/84Plus/PDFs/TI-84-Plus-guidebook_EN.pdf">TI-84 Plus guidebook, math and graph calculations</a>.</p>`,
  },
];

export const calculatorLessons: ContentPage[] = lessons.map(({ slug, ...lesson }) => ({
  ...lesson,
  id: slug,
  route: `/${slug}/`,
  type: 'post',
}));

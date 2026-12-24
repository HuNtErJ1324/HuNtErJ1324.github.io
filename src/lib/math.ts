// Typesets a page's math while the site builds, with the MathJax version and
// SVG output of the self-hosted browser bundle (public/assets/mathjax/, which
// only comments load), so posts ship finished formulas and no MathJax.
import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { SVG } from 'mathjax-full/js/output/svg.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { AssistiveMmlHandler } from 'mathjax-full/js/a11y/assistive-mml.js';
import 'mathjax-full/js/input/tex/ams/AmsConfiguration.js';
import 'mathjax-full/js/input/tex/newcommand/NewcommandConfiguration.js';
import 'mathjax-full/js/util/entities/all.js';

const adaptor = liteAdaptor();
// The hidden MathML beside each SVG, for screen readers
AssistiveMmlHandler(RegisterHTMLHandler(adaptor));

const createDocument = (html: string) => {
	const output = new SVG({ fontCache: 'local' });
	// What a browser would measure: the body font's size and x-height, and the
	// column's width, which only multline and flalign use. Readers' columns
	// differ, so that one is a phone's: a wider one would hide lines off screen
	output.getMetrics = (page) => {
		for (const formula of page.math) formula.setMetrics(16, 8.64, 320, 1e6, 1);
	};
	return mathjax.document(html, {
		// What the browser bundle can use, minus noundefined, which prints an
		// unknown \command in red where this reports it
		InputJax: new TeX({ packages: ['base', 'ams', 'newcommand'] }),
		OutputJax: output
	});
};

// MathJax's own stylesheet, which posts with math put in their head
const styleDocument = createDocument('');
export const mathStyles = adaptor.textContent(styleDocument.outputJax.styleSheet(styleDocument));

// Letters MathJax's font lacks (\text{é}, \text{한}) show in the reader's own
// serif font, whose widths can only be guessed here: for an accented letter,
// its base letter's in MathJax's font; else half an em, or a full one from
// Hangul on (CJK, emoji)
const { font } = styleDocument.outputJax as SVG<unknown, unknown, unknown>;
const letterWidth = (letter: string) =>
	font.getChar('normal', letter.normalize('NFD').codePointAt(0)!)?.[2] ?? (letter < '\u1100' ? 0.5 : 1);
adaptor.nodeSize = (node) => {
	const size = parseFloat(adaptor.getAttribute(node, 'font-size')) / 1000;
	return [[...adaptor.textContent(node)].reduce((width, letter) => width + letterWidth(letter) * size, 0), 1];
};

// Comments, elements MathJax never reads, other tags, and (the second group) text
const PIECES = /<!--[^]*?-->|<(script|noscript|style|textarea|pre|code)\b[^]*?<\/\1>|<(?:"[^"]*"|'[^']*'|[^"'>])*>|([^<]+)/gi;

const mayHoldTex = (text?: string) => text !== undefined && /\\|\$\$/.test(text);

// Replaces the TeX in a page's HTML (\(…\), \[…\], $$…$$) with formulas and
// changes nothing else. MathJax gets all of it as one document, as it would in
// a browser, so a \newcommand or \label works across the page and a \ref can
// point ahead
export function typesetMath(html: string, pathname: string) {
	const texts = [...html.matchAll(PIECES)].map((piece) => piece[2]).filter(mayHoldTex);
	const page = createDocument(texts.map((text) => `<p>${text}</p>`).join('')).render();
	const typeset = adaptor.tags(adaptor.body(page.document), 'p').map((p) => adaptor.innerHTML(p));

	// TeX MathJax can't read must not go live. `astro dev` shows it in place, as an
	// error box or, when its braces don't match, as it was written
	const error = / data-mjx-error="([^"]*)"/.exec(typeset.join(''))?.[1];
	const unmatched = typeset.find((html) => /^\\[([][^]*\\[)\]]$/.test(html));
	if ((error || unmatched) && !import.meta.env.DEV) {
		// A shared draft is private and must not block the site's deploy: it shows
		// the mistake in place too, and the public build log says no more than this
		if (pathname.startsWith('/drafts/')) console.warn('A shared draft has a TeX error, shown in place on its page.');
		else throw new Error(`TeX error on ${pathname}: ${error ?? `unmatched braces in ${unmatched}`}`);
	}

	let i = 0;
	return html.replace(PIECES, (piece, _tag, text) => (mayHoldTex(text) ? typeset[i++] : piece));
}

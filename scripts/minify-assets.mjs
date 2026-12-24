// Minifies the two hand-written files in a finished build, dist/home.css and
// dist/script.js, in place. The sources in public/ keep their comments,
// `astro dev` serves them as written, and the URLs don't change. An error in
// either file fails the build, so a broken one never ships.
import { readFile, writeFile } from 'node:fs/promises';
import { transform } from 'lightningcss';
import { minify } from 'vite';

// The oldest browsers the output has to work in, as Lightning CSS writes
// versions: major << 16 | minor << 8. Without them it assumes the newest: it
// turns max-width queries into width<=, which older phones ignore, and merges
// rules, so one selector a browser doesn't know takes the others down with it
const targets = {
	chrome: 100 << 16,
	firefox: 100 << 16,
	safari: (15 << 16) | (4 << 8),
	ios_saf: (15 << 16) | (4 << 8)
};

const minifyCss = (source) => transform({ filename: 'home.css', code: Buffer.from(source), minify: true, targets }).code;

const minifyJs = async (source) => {
	const { code, errors } = await minify('script.js', source);
	if (errors.length > 0) throw new AggregateError(errors, `script.js: ${errors[0].message}`);
	return code;
};

export const minifyAssets = {
	name: 'minify-assets',
	hooks: {
		'astro:build:done': async ({ dir, logger }) => {
			for (const [name, minifier] of [['home.css', minifyCss], ['script.js', minifyJs]]) {
				const file = new URL(name, dir);
				const source = await readFile(file, 'utf8');
				const output = await minifier(source);
				await writeFile(file, output);
				logger.info(`${name}: ${source.length} → ${output.length} characters`);
			}
		}
	}
};

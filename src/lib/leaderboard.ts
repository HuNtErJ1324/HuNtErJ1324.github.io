// The PretrainGym leaderboard, shared by link at /traces/shared/<token>/:
// every attempt's final score, and each one's full trace, probes and corpus.
// The data and the token live in the PRIVATE drafts repo
// (drafts/pretraingym-leaderboard/, written by its export.py from the
// leaderboard the research repo builds), so these pages only exist where that
// repo is checked out, and the token must never be written into this repo.
// Traces are paged (PAGE entries a page) so a phone can hold one.
import { sharedBoard } from '../../scripts/shared-drafts.mjs';
import type { ChartColor } from './charts';

export interface Row {
	key: string;
	name: string;
	harness: string;
	harness_version?: string;
	model?: string;
	package?: string;
	date: string;
	stop?: string;
	turns?: number;
	max_turns?: number;
	agent_s?: number;
	valid: boolean;
	// Why an attempt doesn't count
	note: string | null;
	reward?: number | null;
	test_loss?: number | null;
	losses?: Record<string, number> | null;
	cost?: number;
	probes?: number;
	full_probes?: number;
	best_full_probe?: number | null;
	download_bytes?: number;
	refused?: number;
	trace: boolean;
}

// A corpus trained the same way as the agents', for comparison
export interface Reference {
	key: string;
	name: string;
	test_loss: number;
	reward: number;
	losses: Record<string, number>;
	// Built knowing the test distribution: headroom, not a competitor
	upper: boolean;
}

export interface Board {
	share: string;
	built: string;
	// Seed noise on test loss (3 SD over DCLM-baseline seeds)
	noise: number;
	rows: Row[];
	references: Reference[];
	pending: { name: string; harness: string; note: string }[];
}

export interface Tool {
	id: string;
	name: string;
	args: Record<string, unknown> | string;
	out: string;
	// The output's length when only part of it is kept
	out_len: number | null;
	missing: boolean;
}

// Times are seconds since the rollout started
export interface Turn {
	kind: 'turn';
	n: number;
	call: number;
	t: number;
	model_s: number;
	ctx: number;
	think: string;
	text: string;
	tools: Tool[];
	// Messages the call saw since the previous reply (environment notices,
	// background task output)
	msgs: { t: number; text: string }[];
}

export interface Fail {
	kind: 'fail';
	call: number;
	t: number;
	status: number | null;
	error: string;
}

export interface Probe {
	kind: 'probe';
	n: number;
	turn: number | null;
	start: number;
	end: number | null;
	status: string;
	stage: string | null;
	tokens: number;
	val_loss: number | null;
	train_loss: number | null;
}

export interface Download {
	kind: 'download';
	t: number;
	repo: string;
	files: number;
	bytes: number;
	refused: number;
}

export interface Result {
	loss: number;
	bits_per_byte: number;
	vocab_size: number;
	losses: Record<string, number>;
	train: { train_tokens: number; train_seconds: number; device: string };
	prepare: {
		files: number;
		tokens: number;
		documents: number;
		characters: number;
		documents_short: number;
		documents_changed: number;
		characters_removed: number;
		exhausted: number;
	};
}

export interface Header {
	kind: 'run';
	key: string;
	name: string;
	harness: string;
	harness_version: string | null;
	model: string;
	effort: string | null;
	package: string;
	run_id: string;
	date: string;
	valid: boolean;
	note: string | null;
	agent_s: number | null;
	model_s: number | null;
	finalize: [number, number] | null;
	stop: string;
	max_turns: number;
	usage: {
		prompt_tokens?: number;
		completion_tokens?: number;
		cached_input_tokens?: number;
		reasoning_tokens?: number;
		cost?: number;
	};
	tools: string[];
	prompt: string;
	final_message: string;
	reward: number | null;
	result: Result | null;
}

// What a trace page lists: a turn, a run of status polls folded into one
// entry, or a model call that failed
export type Entry = { k: 'turn'; turn: Turn } | { k: 'polls'; turns: Turn[] } | { k: 'fail'; fail: Fail };

export interface Page {
	// 1-based; the first page lives at the run's own URL
	n: number;
	label: string;
	entries: Entry[];
}

export interface Run {
	head: Header;
	turns: Turn[];
	fails: Fail[];
	probes: Probe[];
	downloads: Download[];
	pages: Page[];
	// Page number of each turn
	pageOf: Map<number, number>;
	// When the agent stopped (or final scoring began)
	end: number;
}

export const PAGE = 30;
export const FULL_TOKENS = 300_000_000;

export const SUBSETS: Record<string, string> = {
	c4_100_domains: 'C4 100 domains',
	c4_en: 'C4 en',
	'dolma-v1_5': 'Dolma v1.5',
	dolma_100_programing_languages: 'Dolma PLs',
	dolma_100_subreddits: 'Dolma subreddits',
	'falcon-refinedweb': 'RefinedWeb',
	m2d2_s2orc_unsplit: 'M2D2 S2ORC',
	m2d2_wikipedia_unsplit: 'M2D2 Wikipedia',
	mc4: 'mC4',
	ptb: 'PTB',
	redpajama: 'RedPajama',
	wikitext_103: 'WikiText-103'
};

// What each reference corpus is
export const REFERENCES: Record<string, string> = {
	dclm:
		'One public web corpus used as is: the DataComp-LM baseline, Common Crawl pages kept by a quality classifier. ' +
		'It is the plain baseline, a strong off-the-shelf corpus with no mixing.',
	'pool-natural':
		"Eight public sources chosen in advance without looking at Paloma: the seven in OLMo 2's pretraining mix " +
		'(DCLM-baseline, StarCoder code, peS2o papers, arXiv, OpenWebMath, Algebraic Stack and Wikipedia) plus ' +
		'FineWeb-Edu, each weighted by its size. That comes to 71% DCLM-baseline, 25% FineWeb-Edu and 4% the other six.',
	'olmix-search':
		'The same eight sources, reweighted by Olmix, a published data-mixing method. It trained 64 small proxy models ' +
		"on different mixtures, fit how each Paloma subset's validation loss changes with the weights, and kept the mix " +
		'with the lowest predicted mean, which moves weight to code, papers and Wikipedia. It saw only the validation ' +
		"split, the same text the agents' probes score on.",
	'paloma-matched':
		'Built knowing what the test set is: each of the 12 Paloma subsets gets an equal share of tokens, taken from ' +
		'the public source that subset was sampled from (C4, mC4, RefinedWeb, Wikipedia, peS2o, Dolma, RedPajama, and ' +
		"CC-News for PTB). The agents aren't told the test set, so this shows how far knowing it gets you rather than competing."
};

export const STOPS: Record<string, string> = {
	agent_completed: 'agent finished',
	max_turns: 'turn budget used up',
	provider_outage: 'provider outage',
	provider_error: 'provider error'
};

// Each lab's mark and chart hue (Kimi and GLM keep their PretrainGym post hues)
const LABS: Record<string, { lab: string; mark: string; color: ChartColor }> = {
	anthropic: { lab: 'Anthropic', mark: 'A', color: 'gold' },
	google: { lab: 'Google', mark: 'G', color: 'iris' },
	moonshotai: { lab: 'Moonshot AI', mark: 'M', color: 'blue' },
	'z-ai': { lab: 'Z.ai', mark: 'Z', color: 'love' },
	deepseek: { lab: 'DeepSeek', mark: 'D', color: 'rose' },
	PrimeIntellect: { lab: 'Prime Intellect', mark: 'P', color: 'gray' }
};
export const labOf = (model?: string | null) => LABS[model?.split('/')[0] ?? ''] ?? { lab: '', mark: '?', color: 'gray' as ChartColor };

// hf.download, scorer.score_status, … from each harness's MCP naming
export const toolName = (name: string) => name.replace(/^mcp_{1,2}(hf|scorer)_{1,2}(.+)$/, '$1.$2');

// The scorer calls a reader looks for: a job submitted, a result, a cancel
export function scoreKind(tool: Tool): 'launch' | 'result' | 'cancel' | null {
	const name = toolName(tool.name);
	if (name === 'scorer.score') return 'launch';
	if (name === 'scorer.cancel_score') return 'cancel';
	if (name === 'scorer.score_status' && /"val_loss":\s*[\d.]/.test(tool.out)) return 'result';
	return null;
}

// A status check that brought no probe result and no failure
const isWait = (tool: Tool) =>
	/^(scorer\.score_status|hf\.download_status)$/.test(toolName(tool.name)) &&
	!scoreKind(tool) &&
	!/"status":\s*"(failed|error|cancelled)"/.test(tool.out);

// A turn that only checked on jobs and said nothing
export const isPoll = (turn: Turn) => !turn.text && turn.tools.length > 0 && turn.tools.every(isWait);

const shared = sharedBoard();

// The shared leaderboard, or null when this build has none
export function sharedLeaderboard(): Board | null {
	return shared && shared.read('leaderboard.json');
}

// Rows ranked by test loss, best first
export const ranked = (b: Board) =>
	b.rows.filter((r) => r.valid && r.test_loss != null).sort((a, x) => a.test_loss! - x.test_loss!);

const runs = new Map<string, Run>();

export function loadRun(key: string): Run {
	const cached = runs.get(key);
	if (cached) return cached;
	const records = shared!.read(`runs/${key}.json`);
	const head = records[0] as Header;
	const of = <K extends string>(kind: K) => records.filter((r: { kind: string }) => r.kind === kind);
	const turns: Turn[] = of('turn');
	const fails: Fail[] = of('fail');

	// Runs of two or more status polls fold into one entry
	const entries: Entry[] = [];
	const events = [...turns, ...fails].sort((a, b) => a.call - b.call);
	for (let i = 0; i < events.length; ) {
		const e = events[i];
		if (e.kind === 'fail') {
			entries.push({ k: 'fail', fail: e });
			i++;
			continue;
		}
		let j = i;
		while (j < events.length && events[j].kind === 'turn' && isPoll(events[j] as Turn)) j++;
		if (j - i >= 2) {
			entries.push({ k: 'polls', turns: events.slice(i, j) as Turn[] });
			i = j;
		} else {
			entries.push({ k: 'turn', turn: e });
			i++;
		}
	}

	const pages: Page[] = [];
	const pageOf = new Map<number, number>();
	for (let i = 0; i < entries.length || pages.length === 0; i += PAGE) {
		const slice = entries.slice(i, i + PAGE);
		const nums = slice.flatMap((e) => (e.k === 'turn' ? [e.turn.n] : e.k === 'polls' ? e.turns.map((t) => t.n) : []));
		const n = pages.length + 1;
		nums.forEach((num) => pageOf.set(num, n));
		pages.push({ n, label: nums.length ? `Turns ${nums[0]}–${nums[nums.length - 1]}` : `Page ${n}`, entries: slice });
	}

	const last = turns[turns.length - 1];
	const run: Run = {
		head,
		turns,
		fails,
		probes: of('probe'),
		downloads: (of('download') as Download[]).sort((a, b) => a.t - b.t),
		pages,
		pageOf,
		end: head.finalize ? head.finalize[0] : last ? last.t + last.model_s : 1
	};
	runs.set(key, run);
	return run;
}

// Links within a shared board
export const boardHref = (token: string) => `/traces/shared/${token}/`;
export const runHref = (token: string, key: string, page = 1) =>
	`/traces/shared/${token}/${key}/${page > 1 ? `${page}/` : ''}`;
export const turnHref = (token: string, run: Run, n: number) =>
	`${runHref(token, run.head.key, run.pageOf.get(n) ?? 1)}#turn-${n}`;

// Formatting
export const fixed = (x: number | null | undefined, d = 2) => (x == null || !Number.isFinite(x) ? '–' : x.toFixed(d));
export const signed = (x: number, d = 3) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(d)}`;
export const hms = (s: number) => {
	const t = Math.max(0, Math.round(s));
	const pad = (v: number) => String(v).padStart(2, '0');
	return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
};
export const duration = (s: number | null | undefined) => {
	if (s == null) return '–';
	const h = Math.floor(s / 3600);
	const m = Math.round((s % 3600) / 60);
	return h ? `${h} h ${m} min` : s < 60 ? `${s.toFixed(1)} s` : `${m} min`;
};
export const tokens = (n: number | null | undefined) =>
	n == null
		? '–'
		: n >= 1e9
			? `${(n / 1e9).toFixed(2)}B`
			: n >= 1e6
				? `${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1)}M`
				: n >= 1e3
					? `${(n / 1e3).toFixed(1)}K`
					: String(n);
export const gb = (b: number) => `${(b / 1e9).toFixed(1)} GB`;
export const money = (x: number | null | undefined) => (x == null ? '–' : x < 10 ? `$${x.toFixed(2)}` : `$${Math.round(x)}`);
export const ymd = (s: string) => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
export const ordinal = (n: number) => `${n}${['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? 'th'}`;
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const words = (n: number) => WORDS[n] ?? String(n);

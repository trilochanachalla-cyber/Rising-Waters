import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/results-D4TXgu1C.js
var import_jsx_runtime = require_jsx_runtime();
var metrics = [
	{
		label: "Accuracy",
		value: "96.55%"
	},
	{
		label: "Precision (flood)",
		value: "0.97"
	},
	{
		label: "Recall (flood)",
		value: "0.95"
	},
	{
		label: "F1-score",
		value: "0.96"
	}
];
var confusion = [
	[
		"",
		"Pred · No flood",
		"Pred · Flood"
	],
	[
		"Actual · No flood",
		"TN",
		"FP"
	],
	[
		"Actual · Flood",
		"FN",
		"TP"
	]
];
var values = [
	[
		null,
		null,
		null
	],
	[
		null,
		42,
		1
	],
	[
		null,
		1,
		14
	]
];
function ResultsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Results"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl",
						children: "What the numbers say."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg text-muted-foreground",
						children: "Evaluation on a held-out test split, with the fitted StandardScaler applied consistently to both training and test inputs."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4",
				children: metrics.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground",
						children: m.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-serif text-4xl text-foreground",
						children: m.value
					})]
				}, m.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-24 grid gap-12 md:grid-cols-[1fr_1fr] md:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Confusion matrix"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-4xl text-foreground",
						children: "Where the model was right — and where it wasn't."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-muted-foreground",
						children: "The bulk of predictions land on the diagonal (correct calls). Only two records were misclassified across the test set: one flood event missed and one false alarm."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border border-border bg-surface p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
						className: "w-full border-separate border-spacing-1 text-center text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: confusion.map((row, ri) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: row.map((cell, ci) => {
							const v = values[ri][ci];
							const isHeader = ri === 0 || ci === 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: `rounded-lg px-4 py-6 ${isHeader ? "font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground" : ri === 1 && ci === 1 || ri === 2 && ci === 2 ? "bg-accent/20 text-foreground" : "bg-background/40 text-foreground"}`,
								children: isHeader ? cell : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-col items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-serif text-3xl",
										children: v
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[10px] uppercase text-muted-foreground",
										children: cell
									})]
								})
							}, ci);
						}) }, ri)) })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-24 rounded-3xl border border-border bg-surface p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Interpretation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-3xl text-foreground",
						children: "Reliable enough to be useful."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-6 text-muted-foreground md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "High precision means when the model raises a flood alert, it's almost always warranted — reducing alarm fatigue for on-the-ground responders." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "High recall means very few real flood events slip through unpredicted. Combined with hours of lead time, that's the difference between a scramble and a plan." })]
					})
				]
			})
		]
	});
}
//#endregion
export { ResultsPage as component };

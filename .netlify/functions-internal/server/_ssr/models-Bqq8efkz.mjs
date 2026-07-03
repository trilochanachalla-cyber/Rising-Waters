import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/models-Bqq8efkz.js
var import_jsx_runtime = require_jsx_runtime();
var models = [
	{
		name: "Decision Tree",
		accuracy: 96.55,
		role: "Baseline interpretable classifier",
		strengths: "Transparent splits, easy to inspect and explain.",
		weaknesses: "Prone to overfitting on noisy weather patterns.",
		tag: "Baseline"
	},
	{
		name: "Random Forest",
		accuracy: 96.55,
		role: "Ensemble of decision trees",
		strengths: "Reduces variance versus a single tree; robust to outliers.",
		weaknesses: "Larger memory footprint; less transparent than a single tree.",
		tag: "Ensemble"
	},
	{
		name: "K-Nearest Neighbors",
		accuracy: 93.1,
		role: "Instance-based classifier (k=5)",
		strengths: "No training phase; naturally adapts to local patterns.",
		weaknesses: "Sensitive to feature scaling and slower at prediction time.",
		tag: "Distance"
	},
	{
		name: "XGBoost",
		accuracy: 96.55,
		role: "Gradient-boosted trees",
		strengths: "Strong generalisation on structured data; corrects errors iteratively.",
		weaknesses: "More hyperparameters to tune; less immediately interpretable.",
		tag: "Selected",
		selected: true
	}
];
function ModelsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Models"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl",
						children: "Four algorithms. One picked to ship."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg text-muted-foreground",
						children: "Every candidate was trained on the same preprocessed splits and measured with the same metrics. Three tied on accuracy — the tiebreaker was stability and generalisation on structured data."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-6 md:grid-cols-2",
				children: models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `relative flex flex-col rounded-2xl border p-8 transition ${m.selected ? "border-accent/60 bg-surface-elevated shadow-[0_0_60px_-20px_oklch(0.72_0.15_195/0.4)]" : "border-border bg-surface"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `inline-block rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${m.selected ? "bg-accent text-accent-foreground" : "border border-border text-muted-foreground"}`,
									children: m.tag
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-serif text-3xl text-foreground",
									children: m.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: m.role
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground",
									children: "Accuracy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-serif text-4xl text-foreground",
									children: [m.accuracy.toFixed(2), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-lg text-muted-foreground",
										children: "%"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 h-1.5 overflow-hidden rounded-full bg-background/60",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full ${m.selected ? "bg-accent" : "bg-tide"}`,
								style: { width: `${m.accuracy}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-6 space-y-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs uppercase tracking-[0.15em] text-muted-foreground",
								children: "Strengths"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-foreground",
								children: m.strengths
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs uppercase tracking-[0.15em] text-muted-foreground",
								children: "Trade-offs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-muted-foreground",
								children: m.weaknesses
							})] })]
						})
					]
				}, m.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-24 rounded-3xl border border-border bg-surface p-10 md:p-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Why XGBoost"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-4xl text-foreground",
						children: "Boosting beats a lucky tree."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Decision Tree, Random Forest, and XGBoost all reached the same headline accuracy on the held-out test set. XGBoost was selected because it combines many weak learners iteratively, correcting earlier mistakes on each round." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The result is stronger generalisation on tabular meteorological data, less variance across resamples, and more predictable behaviour when new weather patterns arrive at inference time — exactly what an operational early-warning tool needs." })]
					})]
				})
			})
		]
	});
}
//#endregion
export { ModelsPage as component };

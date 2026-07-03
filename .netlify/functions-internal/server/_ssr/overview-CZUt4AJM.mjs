import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/overview-CZUt4AJM.js
var import_jsx_runtime = require_jsx_runtime();
var hero_flood_default = "/assets/hero-flood-CSEo7EeL.jpg";
var stats = [
	{
		label: "Best model accuracy",
		value: "96.55%",
		note: "XGBoost on held-out test set"
	},
	{
		label: "Algorithms compared",
		value: "4",
		note: "Decision Tree · Random Forest · KNN · XGBoost"
	},
	{
		label: "Meteorological features",
		value: "5+",
		note: "Rainfall, cloud visibility, seasonal totals"
	}
];
var scenarios = [
	{
		tag: "Scenario 01",
		title: "Early warning & evacuation planning",
		body: "A meteorologist enters current rainfall and cloud visibility for a flood-prone district. The model returns a high probability of flooding, giving authorities hours of lead time to issue advisories."
	},
	{
		tag: "Scenario 02",
		title: "Disaster response & resource allocation",
		body: "A relief coordinator monitors multiple regions in parallel during monsoon season. Instant risk classifications help prioritise where to move teams, boats, and supplies first."
	},
	{
		tag: "Scenario 03",
		title: "Model validation & performance review",
		body: "A government analyst tests predictions against historical flood events. XGBoost reaches 96.55% accuracy, confirming the system is reliable enough for operational decision support."
	}
];
function Overview() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 -z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_flood_default,
					alt: "Aerial view of a flooded river delta at dusk",
					width: 1920,
					height: 1280,
					className: "h-full w-full object-cover opacity-60"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-6 pt-20 pb-32 md:pt-32 md:pb-44",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
							children: "A machine learning research project"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-6 text-balance font-serif text-5xl leading-[1.05] text-foreground md:text-7xl lg:text-[5.5rem]",
							children: "Reading the sky, before the river rises."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl",
							children: "Rising Waters is a classification system trained on historical rainfall and weather data to predict flood events — giving disaster management teams the hours of warning that conventional forecasts often cannot."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition hover:opacity-90",
								children: "Predict flood chance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/results",
								className: "inline-flex items-center justify-center rounded-full border border-border/80 bg-background/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:bg-secondary/60",
								children: "View model results"
							})]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative -mt-16 px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-7xl gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3",
				children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground",
							children: s.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-serif text-5xl text-foreground",
							children: s.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: s.note
						})
					]
				}, s.label))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto mt-32 max-w-7xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-16 md:grid-cols-[1fr_2fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
					children: "The problem"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-serif text-4xl text-foreground md:text-5xl",
					children: "Floods happen faster than forecasts."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 text-lg leading-relaxed text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every year, floods claim thousands of lives and displace millions. Despite their recurring nature, conventional forecasting still struggles to warn communities early enough to act." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"This project closes that gap with a supervised classification model trained on annual rainfall, cloud visibility, and seasonal rainfall patterns. The output is a simple, actionable signal: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: "flood risk, or no flood risk"
							}),
							"."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"The best-performing model — ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-accent",
								children: "XGBoost"
							}),
							" — is packaged inside a Flask application, ready for deployment on IBM Cloud and accessible to authorities from any location."
						] })
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto mt-32 max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
					children: "Where it's used"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-serif text-4xl text-foreground md:text-5xl",
					children: "Three scenarios, one signal."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/about",
					className: "hidden text-sm text-muted-foreground hover:text-accent md:inline",
					children: "About the project →"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 md:grid-cols-3",
				children: scenarios.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group relative flex flex-col rounded-2xl border border-border bg-surface p-8 transition hover:border-accent/50 hover:bg-surface-elevated",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.25em] text-accent",
							children: s.tag
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-serif text-2xl text-foreground",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted-foreground",
							children: s.body
						})
					]
				}, s.tag))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto mt-32 max-w-7xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-3xl border border-border bg-gradient-tide p-10 md:p-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-10 md:grid-cols-2 md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.3em] text-primary-foreground/70",
							children: "Ready for deployment"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-serif text-4xl leading-tight text-primary-foreground md:text-5xl",
							children: "A model, saved and served."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-md text-primary-foreground/80",
							children: "The trained XGBoost model and its fitted scaler are serialised with Joblib and served via a lightweight Flask app — four pages, one prediction endpoint, zero friction."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 font-mono text-sm text-primary-foreground/90",
						children: [
							"POST /predict",
							"load('floods.save')",
							"load('transform.save')",
							"→ chance.html | no_chance.html"
						].map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg border border-primary-foreground/20 bg-background/20 px-4 py-3 backdrop-blur",
							children: line
						}, line))
					})]
				})
			})
		})
	] });
}
//#endregion
export { Overview as component };

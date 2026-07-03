import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/methodology-CqKE6Lnx.js
var import_jsx_runtime = require_jsx_runtime();
var epics = [
	{
		n: "01",
		title: "Data collection",
		body: "The flood prediction dataset was sourced from Kaggle and loaded into Jupyter for exploration. It contains meteorological features including annual rainfall, cloud visibility and seasonal rainfall (June–September) with a binary flood label."
	},
	{
		n: "02",
		title: "Visualisation & analysis",
		body: "Univariate distribution plots surfaced skew and central tendency; box plots exposed outliers; multivariate heat maps revealed feature dependencies — informing which columns carry real signal for flood classification."
	},
	{
		n: "03",
		title: "Preprocessing",
		body: "Missing values were audited with isnull(); outliers detected and treated using the IQR method with capping (rather than removal, to preserve dataset size); categorical values encoded via feature mapping and label encoding."
	},
	{
		n: "04",
		title: "Split & scale",
		body: "Independent features (X) and target (y) separated. Data split into training and test sets. StandardScaler fitted on training data only and reused for the test set — the fitted scaler is saved so real-time inputs are transformed the same way."
	},
	{
		n: "05",
		title: "Model building",
		body: "Four classifiers trained and evaluated in parallel: Decision Tree, Random Forest, K-Nearest Neighbors and XGBoost. Each measured with accuracy, confusion matrix and full classification report (precision, recall, F1, support)."
	},
	{
		n: "06",
		title: "Selection & deployment",
		body: "XGBoost selected for its generalisation on structured data and resistance to overfitting. Model saved as floods.save, scaler as transform.save, and served through a Flask web app ready for IBM Cloud deployment."
	}
];
var features = [
	{
		name: "Annual rainfall",
		unit: "mm",
		note: "Primary long-run signal"
	},
	{
		name: "Cloud visibility",
		unit: "km",
		note: "Atmospheric conditions"
	},
	{
		name: "Seasonal rainfall",
		unit: "Jun–Sep, mm",
		note: "Monsoon intensity"
	},
	{
		name: "Temperature",
		unit: "°C",
		note: "Contextual weather"
	},
	{
		name: "Humidity",
		unit: "%",
		note: "Contextual weather"
	}
];
function MethodologyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Methodology"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl",
						children: "From raw rainfall to a saved model."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg text-muted-foreground",
						children: "Six ordered stages take the project from a Kaggle dataset to a deployable Flask endpoint. Each stage is independently testable and reproducible."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2",
				children: epics.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "bg-surface p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-sm text-accent",
							children: e.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-2xl text-foreground",
							children: e.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-muted-foreground",
						children: e.body
					})]
				}, e.n))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-24 grid gap-12 md:grid-cols-[1fr_1.4fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Features"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-4xl text-foreground",
						children: "What the model sees."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-muted-foreground",
						children: "Five meteorological variables feed the classifier. All numeric, standardised, and derived from openly available weather observations."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-surface-elevated text-left text-xs uppercase tracking-[0.15em] text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-medium",
									children: "Feature"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-medium",
									children: "Unit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4 font-medium",
									children: "Role"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "bg-surface",
							children: features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4 font-serif text-lg text-foreground",
										children: f.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4 font-mono text-sm text-accent",
										children: f.unit
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-4 text-sm text-muted-foreground",
										children: f.note
									})
								]
							}, f.name))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-surface p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
							children: "Feature scaling"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-serif text-3xl text-foreground",
							children: "One transform, applied twice."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-3xl text-muted-foreground",
							children: "StandardScaler is fitted on the training split to learn each feature's mean and standard deviation. The same fitted scaler transforms the test set — and, critically, is saved to disk so that live inputs at prediction time are standardised in exactly the same way."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-6 overflow-x-auto rounded-xl border border-border bg-background/60 p-6 font-mono text-sm text-muted-foreground",
							children: `from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
X_train = sc.fit_transform(X_train)
X_test  = sc.transform(X_test)
joblib.dump(sc, 'transform.save')`
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center max-w-3xl mx-auto mb-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
							children: "Data Exploration & Analysis"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-serif text-4xl text-foreground",
							children: "Univariate and Multivariate Visual Insights"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: "Plots dynamically generated from the historical meteorological dataset using Matplotlib and Seaborn."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-surface p-8 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-serif text-2xl text-foreground mb-6",
								children: "Feature Distributions (Univariate Analysis)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/plots/distribution_plots.png",
								alt: "Univariate distribution plots grid",
								className: "mx-auto rounded-xl border border-border max-w-full"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-surface p-8 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-serif text-2xl text-foreground mb-6",
								children: "Outlier Analysis (Box Plots)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/plots/box_plots.png",
								alt: "Outlier detection box plots grid",
								className: "mx-auto rounded-xl border border-border max-w-full"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border bg-surface p-8 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-serif text-2xl text-foreground mb-6",
								children: "Multivariate Correlation Heatmap"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/plots/correlation_heatmap.png",
								alt: "Multivariate correlation heatmap",
								className: "mx-auto rounded-xl border border-border max-w-full"
							})]
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { MethodologyPage as component };

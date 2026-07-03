import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-bxtx6vnR.js
var import_jsx_runtime = require_jsx_runtime();
var stack = [
	{
		name: "Python",
		role: "Language"
	},
	{
		name: "NumPy · Pandas",
		role: "Data manipulation"
	},
	{
		name: "Matplotlib · Seaborn",
		role: "Visualisation"
	},
	{
		name: "scikit-learn",
		role: "Preprocessing & models"
	},
	{
		name: "XGBoost",
		role: "Gradient boosting"
	},
	{
		name: "Flask",
		role: "Web application"
	},
	{
		name: "Joblib",
		role: "Model serialisation"
	},
	{
		name: "IBM Cloud",
		role: "Deployment target"
	}
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-16 md:grid-cols-[1.2fr_1fr] md:items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
					children: "About the project"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-serif text-5xl leading-tight text-foreground md:text-6xl",
					children: "Data-driven preparedness for a wetter world."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5 text-lg text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Climate change, unpredictable weather patterns, rapid urbanisation, deforestation and inadequate drainage have made floods more frequent and more severe. The consequences ripple through lives, homes, agriculture and infrastructure." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Rising Waters is a research project that applies supervised classification to historical rainfall and weather data to detect trends and generate early warnings. Its purpose is simple: support government agencies, disaster management authorities and local communities in taking proactive action." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Beyond emergency response, the same signal informs resource allocation, infrastructure planning and long-term environmental management — helping identify high-risk areas before, not after, the next event." })
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-3xl border border-border bg-surface p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs uppercase tracking-[0.3em] text-accent",
					children: "Stack"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 divide-y divide-border",
					children: stack.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif text-lg text-foreground",
							children: s.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground",
							children: s.role
						})]
					}, s.name))
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-24 grid gap-6 md:grid-cols-3",
			children: [
				{
					n: "01",
					title: "Data-driven",
					body: "Every decision — from feature selection to the final algorithm — is grounded in measured performance on real historical data."
				},
				{
					n: "02",
					title: "Reproducible",
					body: "Preprocessing steps, split, scaler and model are all serialised. Anyone can retrain, verify and extend the pipeline."
				},
				{
					n: "03",
					title: "Deployable",
					body: "Packaged behind a small Flask app with clear input and result pages, ready for a scalable IBM Cloud deployment."
				}
			].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-border bg-surface p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm text-accent",
						children: v.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 font-serif text-2xl text-foreground",
						children: v.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: v.body
					})
				]
			}, v.n))
		})]
	});
}
//#endregion
export { AboutPage as component };

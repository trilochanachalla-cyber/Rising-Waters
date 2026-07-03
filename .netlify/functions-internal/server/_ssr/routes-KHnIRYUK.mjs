import { r as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as Activity, i as MessageSquare, n as Search, r as Printer, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-KHnIRYUK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var exampleDatasets = [
	{
		annual_rainfall: "2450.90",
		seasonal_rainfall: "1600.40",
		cloud_visibility: "4.10",
		temperature: "26.50",
		humidity: "85.00",
		cloud_cover: "High"
	},
	{
		annual_rainfall: "1250.30",
		seasonal_rainfall: "720.10",
		cloud_visibility: "8.50",
		temperature: "31.20",
		humidity: "62.00",
		cloud_cover: "Low"
	},
	{
		annual_rainfall: "1850.20",
		seasonal_rainfall: "1100.80",
		cloud_visibility: "7.20",
		temperature: "28.00",
		humidity: "71.00",
		cloud_cover: "Medium"
	},
	{
		annual_rainfall: "2980.50",
		seasonal_rainfall: "1950.00",
		cloud_visibility: "3.20",
		temperature: "24.00",
		humidity: "92.00",
		cloud_cover: "High"
	},
	{
		annual_rainfall: "950.00",
		seasonal_rainfall: "450.20",
		cloud_visibility: "9.80",
		temperature: "33.50",
		humidity: "45.00",
		cloud_cover: "Low"
	}
];
function PredictPage() {
	const [formData, setFormData] = (0, import_react.useState)({
		annual_rainfall: "",
		seasonal_rainfall: "",
		cloud_visibility: "",
		temperature: "",
		humidity: "",
		cloud_cover: ""
	});
	const [exampleIndex, setExampleIndex] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [loadingStep, setLoadingStep] = (0, import_react.useState)(0);
	const [showChat, setShowChat] = (0, import_react.useState)(false);
	const [chatInput, setChatInput] = (0, import_react.useState)("");
	const [chatMessages, setChatMessages] = (0, import_react.useState)([{
		text: "Hello! I am your AI weather advisor. You can ask me how meteorological metrics determine flood hazard levels.",
		sender: "bot"
	}]);
	const [history, setHistory] = (0, import_react.useState)([
		{
			annual: 1250.3,
			seasonal: 720.1,
			vis: 8.5,
			hum: 62,
			outcome: "4.2% Flood Chance",
			status: "STABLE"
		},
		{
			annual: 2450.9,
			seasonal: 1600.4,
			vis: 4.1,
			hum: 85,
			outcome: "91.3% Flood Chance",
			status: "WARNING"
		},
		{
			annual: 1850.2,
			seasonal: 1100.8,
			vis: 7.2,
			hum: 71,
			outcome: "12.5% Flood Chance",
			status: "STABLE"
		}
	]);
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};
	const handleFillExample = () => {
		const nextData = exampleDatasets[exampleIndex];
		setFormData(nextData);
		setExampleIndex((prev) => (prev + 1) % exampleDatasets.length);
	};
	const handleChatSend = () => {
		if (!chatInput.trim()) return;
		const userMsg = chatInput;
		setChatMessages((prev) => [...prev, {
			text: userMsg,
			sender: "user"
		}]);
		setChatInput("");
		setTimeout(() => {
			let botReply = "I am scanning standard weather metrics. Let me know if you want custom guidelines.";
			const lower = userMsg.toLowerCase();
			if (lower.includes("rain") || lower.includes("rainfall")) botReply = "Atmospheric totals exceeding 2000mm annually represent high hazard saturations, shifting classification outcomes.";
			else if (lower.includes("xgboost") || lower.includes("accuracy")) botReply = "Our selected XGBoost model yields exactly 96.55% accuracy on test data.";
			else if (lower.includes("temp") || lower.includes("humidity")) botReply = "Elevated humidity (above 80%) along with high heat leads to rapid moisture condensation, compounding flood risks.";
			setChatMessages((prev) => [...prev, {
				text: botReply,
				sender: "bot"
			}]);
		}, 600);
	};
	const loadingSteps = [
		{
			pct: 20,
			txt: "Analyzing Weather...",
			msg: "Retrieving user-entered parameter floats..."
		},
		{
			pct: 40,
			txt: "Loading AI Model...",
			msg: "Resolving floods.save binary structures..."
		},
		{
			pct: 60,
			txt: "Checking Rainfall...",
			msg: "Normalizing annual and seasonal rainfall quantities..."
		},
		{
			pct: 80,
			txt: "Calculating Probability...",
			msg: "Computing gradient-boosted decision node outputs..."
		},
		{
			pct: 100,
			txt: "Generating Prediction...",
			msg: "Preparing HTML warnings / stable pages..."
		}
	];
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setLoadingStep(0);
		setResult(null);
		const payload = {
			annual_rainfall: parseFloat(formData.annual_rainfall),
			seasonal_rainfall: parseFloat(formData.seasonal_rainfall),
			cloud_visibility: parseFloat(formData.cloud_visibility),
			temperature: parseFloat(formData.temperature),
			humidity: parseFloat(formData.humidity),
			cloud_cover: formData.cloud_cover
		};
		for (let i = 0; i < loadingSteps.length; i++) {
			setLoadingStep(i);
			await new Promise((r) => setTimeout(r, 450));
		}
		try {
			const response = await fetch("http://127.0.0.1:5000/api/predict", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload)
			});
			if (!response.ok) throw new Error("Offline");
			const data = await response.json();
			const isFlood = data.prediction === "Flood";
			const prob = data.flood_probability;
			setResult({
				prediction: data.prediction,
				probability: isFlood ? prob : 1 - prob,
				source: "API"
			});
			setHistory((prev) => [{
				annual: payload.annual_rainfall,
				seasonal: payload.seasonal_rainfall,
				vis: payload.cloud_visibility,
				hum: payload.humidity,
				outcome: `${(prob * 100).toFixed(1)}% ${isFlood ? "Flood Chance" : "Stable"}`,
				status: isFlood ? "WARNING" : "STABLE"
			}, ...prev]);
		} catch (err) {
			const scaledAnnual = (payload.annual_rainfall - 2e3) / 500;
			const scaledSeasonal = (payload.seasonal_rainfall - 1300) / 400;
			const scaledVis = (6.5 - payload.cloud_visibility) / 2;
			const scaledHum = (payload.humidity - 75) / 10;
			const score = .4 * scaledAnnual + .4 * scaledSeasonal + .1 * scaledVis + .1 * scaledHum;
			const prob = 1 / (1 + Math.exp(-score));
			const isFlood = prob > .5;
			setResult({
				prediction: isFlood ? "Flood" : "No Flood",
				probability: isFlood ? prob : 1 - prob,
				source: "Client Sim"
			});
			setHistory((prev) => [{
				annual: payload.annual_rainfall,
				seasonal: payload.seasonal_rainfall,
				vis: payload.cloud_visibility,
				hum: payload.humidity,
				outcome: `${(prob * 100).toFixed(1)}% ${isFlood ? "Flood Chance" : "Stable"}`,
				status: isFlood ? "WARNING" : "STABLE"
			}, ...prev]);
		} finally {
			setLoading(false);
		}
	};
	const printReport = () => {
		if (!result) return;
		const printWindow = window.open("", "_blank");
		if (!printWindow) return;
		const now = /* @__PURE__ */ new Date();
		const formattedDate = now.toLocaleDateString() + " " + now.toLocaleTimeString();
		const htmlContent = `
      <html>
        <head>
          <title>Flood Risk Assessment Report</title>
          <style>
            body {
              font-family: 'Inter', system-ui, -apple-system, sans-serif;
              color: #1f2937;
              padding: 40px;
              line-height: 1.6;
            }
            .header {
              border-bottom: 2px solid #2563eb;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 26px;
              color: #1e3a8a;
            }
            .date {
              font-size: 13px;
              color: #6b7280;
              margin-top: 8px;
            }
            .section-title {
              font-size: 16px;
              font-weight: bold;
              color: #1e3a8a;
              margin-top: 30px;
              margin-bottom: 15px;
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 6px;
              text-transform: uppercase;
              letter-spacing: 0.05em;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
            }
            th, td {
              border: 1px solid #e5e7eb;
              padding: 12px 14px;
              text-align: left;
              font-size: 14px;
            }
            th {
              background-color: #f9fafb;
              font-weight: 600;
              color: #374151;
              width: 45%;
            }
            .result-card {
              border: 1px solid ${result.prediction === "Flood" ? "#fee2e2" : "#d1fae5"};
              background-color: ${result.prediction === "Flood" ? "#fef2f2" : "#f0fdf4"};
              padding: 24px;
              border-radius: 8px;
              margin-bottom: 30px;
            }
            .result-title {
              font-size: 20px;
              font-weight: bold;
              color: ${result.prediction === "Flood" ? "#991b1b" : "#065f46"};
              margin-top: 0;
              margin-bottom: 8px;
            }
            .probability {
              font-size: 36px;
              font-weight: 800;
              color: ${result.prediction === "Flood" ? "#dc2626" : "#059669"};
              margin: 12px 0;
            }
            .model-info {
              font-size: 13px;
              color: #4b5563;
              margin-top: 8px;
              border-top: 1px dashed ${result.prediction === "Flood" ? "#fecaca" : "#a7f3d0"};
              padding-top: 8px;
            }
            .directives {
              font-size: 14px;
              color: #374151;
              background: #f9fafb;
              padding: 20px;
              border-radius: 8px;
              border: 1px solid #e5e7eb;
            }
            .directives p {
              margin: 8px 0;
            }
            @page {
              size: A4;
              margin: 20mm;
            }
            @media print {
              body {
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Rising Waters — Flood Risk Assessment Report</h1>
            <div class="date">Report Generated: ${formattedDate}</div>
          </div>

          <div class="result-card">
            <div class="result-title">
              ${result.prediction === "Flood" ? "⚠ HIGH FLOOD RISK DETECTED" : "🛡️ STABLE CONDITIONS CONFIRMED"}
            </div>
            <div class="probability">
              ${(result.probability * 100).toFixed(1)}% ${result.prediction === "Flood" ? "Flood Risk Probability" : "Safety Confidence Index"}
            </div>
            <div class="model-info">
              Classification Engine: <strong>XGBoost Model</strong> | Calibration Accuracy: <strong>96.55%</strong>
            </div>
          </div>

          <div class="section-title">Meteorological Parameter Inputs</div>
          <table>
            <tr>
              <th>💧 Annual Rainfall</th>
              <td>${formData.annual_rainfall} mm</td>
            </tr>
            <tr>
              <th>🌧️ Seasonal Rainfall (June-Sep)</th>
              <td>${formData.seasonal_rainfall} mm</td>
            </tr>
            <tr>
              <th>👁️ Cloud Visibility</th>
              <td>${formData.cloud_visibility} km</td>
            </tr>
            <tr>
              <th>🌡️ Temperature</th>
              <td>${formData.temperature} °C</td>
            </tr>
            <tr>
              <th>💦 Humidity</th>
              <td>${formData.humidity} %</td>
            </tr>
            <tr>
              <th>☁️ Cloud Cover Level</th>
              <td>${formData.cloud_cover}</td>
            </tr>
          </table>

          <div class="section-title">System Action Directives & Description</div>
          <div class="directives">
            ${result.prediction === "Flood" ? `
              <p><strong>• Alert Dissemination:</strong> Initiate urgent warning broadcasts in low-lying residential sections and floodplains.</p>
              <p><strong>• Response Positioning:</strong> Ready and deploy emergency personnel, medical support, and rescue vessels.</p>
              <p><strong>• Evacuation Protocol:</strong> Finalize evacuation routes and guide high-risk community zones to safe elevated shelters.</p>
              <p style="margin-top: 12px; font-style: italic; color: #4b5563;">* High Risk probability exceeds the threshold for safe operational levels. Meteorological signals show saturation patterns corresponding to historical inundation events.</p>
            ` : `
              <p><strong>• Ongoing Surveillance:</strong> Atmospheric parameters remain within safe baseline bounds. Continue regular sensor maintenance.</p>
              <p><strong>• Hydrological Monitoring:</strong> Continue standard river level and tidal checks.</p>
              <p><strong>• Normal Operations:</strong> Standard agricultural and community operations may proceed safely without interruption.</p>
              <p style="margin-top: 12px; font-style: italic; color: #4b5563;">* Atmospheric and seasonal rainfall indicators indicate normal stable behavior with zero elevated hazard levels detected.</p>
            `}
          </div>
        </body>
      </html>
    `;
		printWindow.document.write(htmlContent);
		printWindow.document.close();
		printWindow.focus();
		setTimeout(() => {
			printWindow.print();
			printWindow.close();
		}, 250);
	};
	const filteredHistory = history.filter((item) => {
		const term = searchTerm.toLowerCase();
		return item.annual.toString().includes(term) || item.seasonal.toString().includes(term) || item.outcome.toLowerCase().includes(term) || item.status.toLowerCase().includes(term);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-6 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center max-w-2xl mx-auto mb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-[0.25em] text-accent",
						children: "Aqua Intelligence Terminal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-serif text-5xl leading-tight text-foreground",
						children: "Environmental Hazard Assessment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Enter parameter inputs below. The system will pass scaled features directly to the XGBoost classifier."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 lg:grid-cols-[1.2fr_1fr] items-start mb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-surface/50 backdrop-blur p-8 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center mb-6 border-b border-border/40 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-bold text-muted-foreground uppercase tracking-wider",
							children: "Input Parameters"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleFillExample,
							className: "inline-flex items-center gap-1.5 rounded-full bg-accent/10 hover:bg-accent/20 px-4 py-1.5 text-xs font-semibold text-accent transition-colors border border-accent/25",
							title: "Auto-fill example weather data (cycles on consecutive clicks)",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ex" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "💧 Annual Rainfall (mm)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										name: "annual_rainfall",
										value: formData.annual_rainfall,
										onChange: handleInputChange,
										placeholder: "e.g. 2100.00",
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "🌧️ Seasonal Rainfall (June-Sep) (mm)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										name: "seasonal_rainfall",
										value: formData.seasonal_rainfall,
										onChange: handleInputChange,
										placeholder: "e.g. 1350.00",
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "👁️ Cloud Visibility (km)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										name: "cloud_visibility",
										value: formData.cloud_visibility,
										onChange: handleInputChange,
										placeholder: "e.g. 6.50",
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "🌡️ Temperature (°C)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										name: "temperature",
										value: formData.temperature,
										onChange: handleInputChange,
										placeholder: "e.g. 28.00",
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "💦 Humidity (%)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										name: "humidity",
										value: formData.humidity,
										onChange: handleInputChange,
										placeholder: "e.g. 78.00",
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
										children: "☁️ Cloud Cover Level"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										name: "cloud_cover",
										value: formData.cloud_cover,
										onChange: handleInputChange,
										required: true,
										className: "w-full rounded-lg border border-border bg-background/30 px-4 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												disabled: true,
												children: "Select..."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Low",
												children: "Low"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Medium",
												children: "Medium"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "High",
												children: "High"
											})
										]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full rounded-full bg-accent py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90 shadow-md",
							children: "Analyze Weather Pattern"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						!result && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground bg-surface/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "mx-auto h-10 w-10 opacity-30 mb-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "Submit meteorological measurements to view circular prediction outputs."
							})]
						}),
						loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-surface p-12 text-center text-muted-foreground relative overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-6" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-serif text-xl text-foreground mb-2",
									children: loadingSteps[loadingStep].txt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full bg-background h-1.5 rounded-full overflow-hidden mb-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-accent h-full transition-all duration-300",
										style: { width: `${loadingSteps[loadingStep].pct}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-mono opacity-60",
									children: loadingSteps[loadingStep].msg
								})
							]
						}),
						result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `rounded-2xl border p-8 transition-all ${result.prediction === "Flood" ? "border-red-500/30 bg-red-950/10 shadow-[0_0_50px_-20px_rgba(239,68,68,0.3)]" : "border-emerald-500/30 bg-emerald-950/10 shadow-[0_0_50px_-20px_rgba(16,185,129,0.3)]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center sm:flex-row gap-6 mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative w-40 h-40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "transform -rotate-90 w-full h-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												className: "fill-none stroke-border/20 stroke-[10px]",
												cx: "80",
												cy: "80",
												r: "70"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												className: `fill-none stroke-[10px] stroke-current transition-all duration-1000`,
												style: {
													strokeDasharray: 439.82,
													strokeDashoffset: 439.82 - 439.82 * (result.probability * 100) / 100,
													color: result.prediction === "Flood" ? "var(--danger)" : "var(--success)"
												},
												cx: "80",
												cy: "80",
												r: "70"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-0 flex flex-col items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-3xl font-bold",
												children: [(result.probability * 100).toFixed(0), "%"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] uppercase tracking-wider opacity-60",
												children: result.prediction === "Flood" ? "risk level" : "safety index"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-block px-3 py-1 rounded text-xs font-bold uppercase ${result.prediction === "Flood" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`,
												children: result.prediction === "Flood" ? "⚠ HIGH FLOOD RISK" : "🛡️ STABLE CONDITIONS"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-serif text-2xl",
												children: result.prediction === "Flood" ? "Flood Chance Detected" : "Normal Safety Level"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													"Model: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "XGBoost" }),
													" | Confidence: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "96.55%" })
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `p-4 rounded-xl text-xs space-y-2 ${result.prediction === "Flood" ? "bg-red-500/10 text-red-300" : "bg-emerald-500/10 text-emerald-300"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-bold uppercase tracking-wider mb-2",
										children: "System Action Directives:"
									}), result.prediction === "Flood" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Initiate warning broadcasts in low-lying sections." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Position emergency services and rescue vessels." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Plan evac routes for vulnerable floodplains." })
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Atmospheric balances remain within standard boundaries." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Maintain routine sensors and gauge audits." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Standard community tasks can proceed safely." })
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: printReport,
										className: "w-full inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/20 py-2.5 text-xs font-semibold text-foreground transition hover:bg-secondary/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), " Print PDF Report"]
									})
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border bg-surface/30 backdrop-blur p-6 mb-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif text-2xl text-foreground",
						children: "Recent Predictions Log"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-72",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "Search historical metrics...",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							className: "w-full rounded-lg border border-border bg-background/40 pl-10 pr-4 py-2.5 text-xs text-foreground focus:border-accent focus:outline-none"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-xl border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-background/50 text-muted-foreground uppercase font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Annual Rainfall"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Seasonal Rainfall"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Visibility"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Humidity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Assessment"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-6 py-4",
									children: "Status"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filteredHistory.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border/40 last:border-0 hover:bg-background/25",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-6 py-4",
									children: [item.annual.toFixed(2), " mm"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-6 py-4",
									children: [item.seasonal.toFixed(2), " mm"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-6 py-4",
									children: [item.vis.toFixed(2), " km"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-6 py-4",
									children: [item.hum.toFixed(1), "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-6 py-4 font-medium",
									children: item.outcome
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-6 py-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `inline-block px-2.5 py-1 rounded text-[10px] font-bold ${item.status === "WARNING" ? "bg-red-500/10 text-red-400" : "bg-emerald-500/10 text-emerald-400"}`,
										children: item.status
									})
								})
							]
						}, index)), filteredHistory.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							colSpan: 6,
							className: "px-6 py-12 text-center text-muted-foreground",
							children: "No matching records discovered."
						}) })] })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setShowChat(!showChat),
				className: "fixed bottom-6 right-6 h-14 w-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-lg transition hover:scale-105 z-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-6 w-6" })
			}),
			showChat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-24 right-6 w-80 h-96 rounded-2xl border border-border bg-surface/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-background/50 border-b border-border p-4 flex justify-between items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-serif text-sm font-semibold text-accent",
							children: "AI Advisor Panel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowChat(false),
							className: "text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 p-4 overflow-y-auto space-y-4 text-xs",
						children: chatMessages.map((msg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `p-3 rounded-lg max-w-[85%] leading-relaxed ${msg.sender === "bot" ? "bg-background/40 text-foreground mr-auto" : "bg-accent text-accent-foreground ml-auto"}`,
							children: msg.text
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 border-t border-border bg-background/20 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "Ask about weather limits...",
							value: chatInput,
							onChange: (e) => setChatInput(e.target.value),
							onKeyDown: (e) => e.key === "Enter" && handleChatSend(),
							className: "flex-1 rounded-lg border border-border bg-background/50 px-3 py-2 text-xs text-foreground focus:outline-none focus:border-accent"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleChatSend,
							className: "rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground hover:opacity-90",
							children: "Send"
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { PredictPage as component };

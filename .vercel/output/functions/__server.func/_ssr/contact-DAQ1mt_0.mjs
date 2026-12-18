import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-DAQ1mt_0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	name: "",
	org: "",
	line: "ویدیو",
	message: ""
};
var storageKey = "harcat-brief";
function ContactPage() {
	const [brief, setBrief] = (0, import_react.useState)(empty);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const raw = localStorage.getItem(storageKey);
		if (!raw) return;
		try {
			const data = JSON.parse(raw);
			if (!data || typeof data !== "object") return;
			const record = data;
			setBrief({
				name: typeof record.name === "string" ? record.name : "",
				org: typeof record.org === "string" ? record.org : "",
				line: typeof record.line === "string" ? record.line : "ویدیو",
				message: typeof record.message === "string" ? record.message : ""
			});
		} catch {}
	}, []);
	function update(partial) {
		setBrief((prev) => {
			const next = {
				...prev,
				...partial
			};
			localStorage.setItem(storageKey, JSON.stringify(next));
			return next;
		});
		setSent(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[0.8fr_1.2fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "تماس"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold md:text-5xl",
				children: "یک صفحه کافی است."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-8 text-muted",
				children: "نام، موضوع، و اینکه کار از کدام رشته است. پیش‌نویس همین‌جا در مرورگر می‌ماند تا اگر تب را ببندید، جمله گم نشود."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm leading-7 text-muted",
				children: "این فرم به صندوقی وصل نیست. رسیدش واقعی است، ارسالِ پشت‌صحنه‌اش نه. برای نسخهٔ بعدی، آدرس را می‌گذارید."
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "glass rounded-3xl p-5 md:p-8",
			onSubmit: (event) => {
				event.preventDefault();
				if (brief.name.trim().length < 2 || brief.message.trim().length < 8) {
					setError("نام و یک توضیح کوتاه لازم است. گربه به‌جای شما نمی‌نویسد.");
					setSent(false);
					return;
				}
				setError("");
				setSent(true);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: ["نام", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						value: brief.name,
						onChange: (event) => update({ name: event.target.value }),
						className: "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent",
						autoComplete: "name"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm",
					children: ["سازمان، اگر هست", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: brief.org,
						onChange: (event) => update({ org: event.target.value }),
						className: "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent",
						autoComplete: "organization"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm",
					children: ["رشته", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: brief.line,
						onChange: (event) => update({ line: event.target.value }),
						className: "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "ویدیو" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "گرافیک" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "هوش مصنوعی" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "هنوز نمی‌دانم" })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm",
					children: ["کار", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						required: true,
						value: brief.message,
						onChange: (event) => update({ message: event.target.value }),
						rows: 5,
						className: "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-accent",
					children: error
				}) : null,
				sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm leading-7",
					children: [
						"رسید، ",
						brief.name,
						". اگر کار واقعی باشد، جواب را یک انسان می‌نویسد. گربه نه. رشته: ",
						brief.line,
						"."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent",
					children: "ثبت روی میز"
				})
			]
		})]
	});
}
export { ContactPage as component };

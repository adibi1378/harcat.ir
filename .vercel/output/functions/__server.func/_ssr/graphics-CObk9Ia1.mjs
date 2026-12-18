import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ProjectList } from "./project-list-4ZYWXESS.mjs";
import { r as byDiscipline } from "./router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/graphics-CObk9Ia1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lines = [
	{
		id: "all",
		label: "همه",
		text: "گرافیک را به سه کار تقسیم کرده‌ایم: هویت، کمپین، نشر و بسته."
	},
	{
		id: "identity",
		label: "هویت",
		text: "علامت باید در رسید، تابلو و هدر یکی بماند."
	},
	{
		id: "campaign",
		label: "کمپین",
		text: "یک سیستم، چند سطح. بیننده نباید هر بار از نو یاد بگیرد کجا را بخواند."
	},
	{
		id: "print",
		label: "نشر و بسته",
		text: "کاغذ دروغ تصویر متحرک را نمی‌پذیرد. اگر شلوغ است، در چاپ بدتر می‌شود."
	}
];
function GraphicsPage() {
	const [line, setLine] = (0, import_react.useState)("all");
	const copy = lines.find((item) => item.id === line) ?? lines[0];
	const items = (0, import_react.useMemo)(() => {
		const all = byDiscipline("graphics");
		return line === "all" ? all : all.filter((item) => item.kind === line);
	}, [line]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "گرافیک"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold md:text-6xl",
				children: "ثابت، به قصد."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-[1.2fr_0.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-3xl p-6 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "یک سطح، نه سه فونت"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-4xl font-semibold leading-snug md:text-5xl",
							children: "حاشیه را خلوت نگه دارید تا کلمه دیده شود."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 flex flex-wrap gap-2",
							children: lines.map((item) => {
								const active = line === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => setLine(item.id),
									className: "inline-flex min-h-11 items-center rounded-full px-4 text-sm " + (active ? "bg-fg text-bg" : "border border-line"),
									children: item.label
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-lg leading-8 text-muted",
							children: copy.text
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: "overflow-hidden rounded-3xl border border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/cats/black.jpg",
							alt: "گربهٔ سیاه، نیمرخ، ثابت",
							className: "portrait w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: "overflow-hidden rounded-3xl border border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/cats/cream.jpg",
							alt: "گربهٔ کرم، نشسته، ثابت",
							className: "portrait w-full object-cover"
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "این دو قاب حرکت نمی‌کنند. عمداً. گرافیک همین‌جا از ویدیو جدا می‌شود."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectList, { items })
			})
		]
	});
}
export { GraphicsPage as component };

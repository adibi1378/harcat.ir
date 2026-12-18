import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Film } from "./film-BIXzc7sF.mjs";
import { t as ProjectList } from "./project-list-4ZYWXESS.mjs";
import { r as byDiscipline } from "./router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/video-DnJ5geRJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lines = [
	{
		id: "all",
		label: "همه",
		text: "سه شکل. هر کدام قاعدهٔ خودش را دارد و با بقیه قاطی نمی‌شود."
	},
	{
		id: "motion",
		label: "موشن‌گرافی",
		text: "حرکت برای فهمیدن علامت یا عنوان. نه برای پر کردن سکوت."
	},
	{
		id: "teaser",
		label: "تیزر و کلیپ",
		text: "کوتاه، قابل‌برش، و بدون شعاری که محصول را بپوشاند."
	},
	{
		id: "documentary",
		label: "مستند",
		text: "زمان بیشتر، جمله کمتر. اگر فضا حرف می‌زند، گوینده کنار می‌رود."
	}
];
function VideoPage() {
	const [line, setLine] = (0, import_react.useState)("all");
	const copy = lines.find((item) => item.id === line) ?? lines[0];
	const items = (0, import_react.useMemo)(() => {
		const all = byDiscipline("video");
		return line === "all" ? all : all.filter((item) => item.kind === line);
	}, [line]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "ویدیو"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold md:text-6xl",
				children: "تصویر، فقط به اندازهٔ لازم."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 md:grid-cols-[1fr_1fr] md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					role: "group",
					"aria-label": "شکل ویدیو",
					children: lines.map((item) => {
						const active = line === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": active,
							onClick: () => setLine(item.id),
							className: "inline-flex min-h-11 items-center rounded-full px-4 text-sm " + (active ? "bg-fg text-bg" : "border border-line text-muted"),
							children: item.label
						}, item.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-md leading-8 text-muted",
					children: copy.text
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
					src: "/cats/tabby.mp4",
					poster: "/cats/tabby.jpg",
					label: "راه‌راه، دو قدم. نمونهٔ حرکتِ کوتاه، نه نمایش."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectList, { items })
			})
		]
	});
}
export { VideoPage as component };

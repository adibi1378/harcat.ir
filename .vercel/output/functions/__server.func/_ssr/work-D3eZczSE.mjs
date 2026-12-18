import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ProjectList } from "./project-list-4ZYWXESS.mjs";
import { a as disciplineLabel, s as projects } from "./router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/work-D3eZczSE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var filters = [
	"all",
	"video",
	"graphics",
	"ai"
];
function WorkPage() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const items = (0, import_react.useMemo)(() => filter === "all" ? projects : projects.filter((item) => item.discipline === filter), [filter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "نمونه‌کار"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold md:text-6xl",
				children: "کار، بدون پوشهٔ اضافه."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-2xl text-muted leading-8",
				children: "هر ردیف یک کار است: رشته، شکل، سال. اگر چیزی این‌جا مشتری واقعی معرفی شده، برای نشان دادن ساختار است."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				role: "group",
				"aria-label": "فیلتر رشته",
				children: filters.map((key) => {
					const active = filter === key;
					const label = key === "all" ? "همه" : disciplineLabel[key];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": active,
						onClick: () => setFilter(key),
						className: "inline-flex min-h-11 items-center rounded-full px-4 text-sm " + (active ? "bg-fg text-bg" : "border border-line text-muted"),
						children: label
					}, key);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectList, { items })
			})
		]
	});
}
export { WorkPage as component };

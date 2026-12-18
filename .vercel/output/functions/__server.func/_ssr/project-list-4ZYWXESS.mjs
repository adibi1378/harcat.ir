import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as faNum } from "./router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/project-list-4ZYWXESS.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectList({ items }) {
	if (items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-10 text-muted",
		children: "در این دسته هنوز نمونه‌ای نگذاشته‌ایم."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "border-t border-line",
		children: items.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/work/$slug",
				params: { slug: project.slug },
				className: "grid min-h-16 grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted tabular-nums",
						children: faNum(String(index + 1).padStart(2, "0"))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: project.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: project.summary
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "col-start-2 mt-2 text-sm text-muted sm:col-start-auto sm:mt-0 sm:text-end",
						children: [
							project.kindLabel,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 text-line",
								children: "/"
							}),
							project.year
						]
					})
				]
			})
		}, project.slug))
	});
}
export { ProjectList as t };

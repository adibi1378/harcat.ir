import { x as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as disciplineLabel, n as Route } from "./_ssr/router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-DLvJl-QZ.js
var import_jsx_runtime = require_jsx_runtime();
function CasePage() {
	const project = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/work",
				className: "inline-flex min-h-11 items-center text-sm text-muted",
				children: "کارها"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-sm text-muted",
				children: [
					disciplineLabel[project.discipline],
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2",
						children: "/"
					}),
					project.kindLabel
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-4xl font-semibold md:text-6xl",
				children: project.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-2xl text-lg leading-8",
				children: project.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-10 grid gap-4 border-y border-line py-6 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "مشتری",
						value: project.client
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "سال",
						value: project.year
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "نقش",
						value: project.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
						label: "شکل",
						value: project.kindLabel
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm text-muted",
					children: "مسأله"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 leading-8",
					children: project.problem
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm text-muted",
					children: "آنچه ساختیم"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 leading-8",
					children: project.made
				})] })]
			}),
			project.demo?.to === "/atlas/$slug" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/atlas/$slug",
				params: { slug: project.demo.slug },
				className: "mt-10 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent",
				children: project.demo.label
			}) : null,
			project.demo?.to === "/ai" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/ai",
				hash: project.demo.hash,
				className: "mt-10 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent",
				children: project.demo.label
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm text-muted",
				children: "نمونهٔ نمایشی. عدد و نقل‌قول مشتری واقعی این‌جا نداریم، چون نداریم."
			})
		]
	});
}
function Meta({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-sm text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1",
		children: value
	})] });
}
export { CasePage as component };

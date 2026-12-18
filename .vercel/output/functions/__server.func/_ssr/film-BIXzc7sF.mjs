import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/film-BIXzc7sF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Film({ src, poster, label }) {
	const [play, setPlay] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		setPlay(!media.matches);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "overflow-hidden rounded-3xl border border-line bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative aspect-video",
			children: play ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				className: "absolute inset-0 h-full w-full object-cover",
				autoPlay: true,
				muted: true,
				loop: true,
				playsInline: true,
				poster,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
					src,
					type: "video/mp4"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: poster,
				alt: label,
				className: "absolute inset-0 h-full w-full object-cover"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
			className: "flex items-center justify-between gap-4 px-4 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "inline-flex min-h-11 items-center px-2 font-medium",
				onClick: () => setPlay((value) => !value),
				children: play ? "ثابت" : "حرکت"
			})]
		})]
	});
}
export { Film as t };

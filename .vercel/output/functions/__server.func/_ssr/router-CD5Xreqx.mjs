import { r as __toESM } from "../_runtime.mjs";
import { Kt as notFound, _ as createFileRoute, b as useRouter, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, qt as require_react, u as Scripts, v as createRootRoute, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-CD5Xreqx.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function Mark({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		onClick,
		className: "flex min-h-11 items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 32 32",
			className: "size-8 text-fg",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M7 18 L11.2 8 L15.4 18",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16.6 18 L20.8 8 L25 18",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M6 22.5 H26",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinecap: "round"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex flex-col leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-base font-semibold",
				children: "حرکت"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 text-xs text-muted",
				dir: "ltr",
				children: "harcat"
			})]
		})]
	});
}
var links = [
	{
		to: "/work",
		label: "کار"
	},
	{
		to: "/video",
		label: "ویدیو"
	},
	{
		to: "/graphics",
		label: "گرافیک"
	},
	{
		to: "/ai",
		label: "هوش مصنوعی"
	},
	{
		to: "/about",
		label: "درباره"
	},
	{
		to: "/contact",
		label: "تماس"
	}
];
function Shell({ children }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "glass sticky top-0 z-30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { onClick: () => setOpen(false) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-1 lg:flex",
							"aria-label": "اصلی",
							children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: link.to,
								className: "inline-flex min-h-11 items-center px-3 text-sm",
								activeOptions: { exact: link.to === "/work" ? false : true },
								activeProps: { className: "text-fg font-medium" },
								inactiveProps: { className: "text-muted hover:text-fg" },
								children: link.label
							}, link.to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center lg:hidden",
							"aria-expanded": open,
							"aria-label": open ? "بستن فهرست" : "گشودن فهرست",
							onClick: () => setOpen((value) => !value),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "border-t border-line px-5 py-3 lg:hidden",
					"aria-label": "موبایل",
					children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: link.to,
						className: "flex min-h-11 items-center text-base",
						activeProps: { className: "text-fg font-medium" },
						inactiveProps: { className: "text-muted" },
						children: link.label
					}, link.to))
				}) : null]
			}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-24 border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "استودیو حرکت"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted",
							children: "ویدیو، گرافیک، هوش مصنوعی. دامنه harcat است؛ گربه از عمد آن‌جاست."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-6 text-muted",
							children: "گربهٔ دفتر روی کیبورد است. جواب کمی دیر می‌رسد. کار نه."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-6 text-muted",
							children: "نمونه‌کارهای این نسخه برای نمایش ساختار سایت ساخته شده‌اند، نه گزارش مشتری واقعی."
						})
					]
				})
			})
		]
	});
}
var styles_default = "/assets/styles-B6KtAzQj.css";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "استودیو حرکت" },
			{
				name: "description",
				content: "استودیو حرکت؛ ویدیو، گرافیک و هوش مصنوعی. موشن، تیزر، مستند، بازی، اطلس و نرم‌افزار. harcat"
			},
			{
				name: "theme-color",
				content: "#f4f2ee"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fa",
		dir: "rtl",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	}),
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "۴۰۴"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold",
				children: "این صفحه حرکت نکرده است."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-md text-muted",
				children: "آدرس غلط است، یا هنوز نساخته‌ایم. از کارها شروع کنید."
			})
		]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-C4q8VSTf.mjs");
var Route$9 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./about-CsXg2pKm.mjs");
var Route$8 = createFileRoute("/about")({
	head: () => ({ meta: [{ title: "درباره — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./ai-CC2Iicoi.mjs");
var Route$7 = createFileRoute("/ai")({
	head: () => ({ meta: [{ title: "هوش مصنوعی — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./contact-DAQ1mt_0.mjs");
var Route$6 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "تماس — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./graphics-CObk9Ia1.mjs");
var Route$5 = createFileRoute("/graphics")({
	head: () => ({ meta: [{ title: "گرافیک — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./video-DnJ5geRJ.mjs");
var Route$4 = createFileRoute("/video")({
	head: () => ({ meta: [{ title: "ویدیو — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./route-Z9wjA6at.mjs");
var Route$3 = createFileRoute("/work")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var eraLabel = {
	myth: "اسطوره",
	hero: "پهلوانی",
	history: "تاریخی"
};
var figures = [
	{
		id: "keyumars",
		name: "کیومرث",
		era: "myth",
		role: "آغاز پادشاهی",
		summary: "در آغاز شاهنامه، نخستین کسی است که آیین شهریاری به او نسبت داده می‌شود. مدخل را کوتاه نگه داشته‌ایم؛ نسب‌نامه جای این صفحه نیست.",
		links: ["hushang"]
	},
	{
		id: "hushang",
		name: "هوشنگ",
		era: "myth",
		role: "آتش و آهن",
		summary: "جشن سده و کشف آتش در روایت فردوسی به دورهٔ او گره خورده است. از کیومرث می‌آید و به جمشید راه می‌دهد.",
		links: ["keyumars", "jamshid"]
	},
	{
		id: "jamshid",
		name: "جمشید",
		era: "myth",
		role: "فرّ و سقوط",
		summary: "نوروز، پیشه‌ها و شکوه با نام او آمده. بعد فرّ می‌رود و ضحاک بر تخت می‌نشیند. این خلاصه، شعر را عوض نمی‌کند.",
		links: ["hushang", "zahhak"]
	},
	{
		id: "zahhak",
		name: "ضحاک",
		era: "myth",
		role: "بیداد",
		summary: "هزار سال در روایت، و دو مار بر دوش. فریدون او را فرو می‌افکند. مدخل، قضاوت اخلاقی اضافه نکرده است.",
		links: ["jamshid", "fereydun"]
	},
	{
		id: "fereydun",
		name: "فریدون",
		era: "myth",
		role: "تقسیم جهان",
		summary: "ضحاک را می‌بندد و جهان را میان سه پسر بخش می‌کند. سهم ایرج، ایران است و آغاز یک خصومت طولانی.",
		links: ["zahhak", "iraj"]
	},
	{
		id: "iraj",
		name: "ایرج",
		era: "myth",
		role: "سهم ایران",
		summary: "کوچک‌ترین پسر فریدون. کشته شدنش در روایت، ریشهٔ کین میان ایران و توران است.",
		links: ["fereydun"]
	},
	{
		id: "zal",
		name: "زال",
		era: "hero",
		role: "زابل",
		summary: "پدر رستم و همسر رودابه. سپیدمویی‌اش در کودکی او را از سام جدا می‌کند و بعد به داستان برمی‌گرداند.",
		links: ["rudabeh", "rostam"]
	},
	{
		id: "rudabeh",
		name: "رودابه",
		era: "hero",
		role: "مادر رستم",
		summary: "دختر مهراب کابلی. پیوندش با زال، تولد رستم را ممکن می‌کند. در این اطلس بیشتر نسبت است تا وصف.",
		links: ["zal", "rostam"]
	},
	{
		id: "rostam",
		name: "رستم",
		era: "hero",
		role: "پهلوان زابل",
		summary: "محور بخش پهلوانی. دو نقطهٔ سنگین: جنگ با سهراب، و جنگ با اسفندیار. بقیهٔ عمرش در نسبت با شاهان می‌گذرد.",
		links: [
			"zal",
			"rudabeh",
			"tahmineh",
			"sohrab",
			"siavash",
			"kavus",
			"esfandiar"
		]
	},
	{
		id: "tahmineh",
		name: "تهمینه",
		era: "hero",
		role: "مادر سهراب",
		summary: "دختر شاه سمنگان. سهراب را بزرگ می‌کند و بازوبند رستم را به او می‌سپارد. دیدار بعد، دیر است.",
		links: ["rostam", "sohrab"]
	},
	{
		id: "sohrab",
		name: "سهراب",
		era: "hero",
		role: "پسر رستم",
		summary: "پدر را می‌جوید و به دست پدر کشته می‌شود، بی‌آنکه یکدیگر را به وقت بشناسند. مدخل همین را نگه می‌دارد.",
		links: ["rostam", "tahmineh"]
	},
	{
		id: "siavash",
		name: "سیاوش",
		era: "hero",
		role: "در توران",
		summary: "از دربار کیکاووس به توران می‌رود. کشته شدنش به دستور افراسیاب، کین سیاوش را باز می‌کند.",
		links: [
			"kavus",
			"afrasiab",
			"rostam"
		]
	},
	{
		id: "kavus",
		name: "کیکاووس",
		era: "hero",
		role: "شاه",
		summary: "شاه پرتوقع بخش پهلوانی. رستم بارها او را از تصمیم بد درمی‌آورد. سیاوش پسر اوست.",
		links: ["rostam", "siavash"]
	},
	{
		id: "afrasiab",
		name: "افراسیاب",
		era: "hero",
		role: "توران",
		summary: "شاه توران و طرف مقابل ایران در بخش بزرگی از حماسه. مرگ سیاوش به او بسته است.",
		links: ["siavash"]
	},
	{
		id: "esfandiar",
		name: "اسفندیار",
		era: "hero",
		role: "رویین‌تن",
		summary: "شاهزادهٔ دین‌دار که به جنگ رستم فرستاده می‌شود. رویین‌تنی‌اش یک راه باز دارد. نتیجه برای هر دو سنگین است.",
		links: ["rostam"]
	},
	{
		id: "iskandar",
		name: "اسکندر",
		era: "history",
		role: "بخش تاریخی",
		summary: "در شاهنامه، اسکندر هم فاتح است هم در بافت قصه‌های ایرانی بازنویسی شده. این مدخل تاریخ دانشگاهی نیست.",
		links: ["ardeshir"]
	},
	{
		id: "ardeshir",
		name: "اردشیر بابکان",
		era: "history",
		role: "آغاز ساسانی",
		summary: "بنیان‌گذار ساسانیان در روایت پایان کتاب. از این‌جا حماسه به تاریخِ نزدیک‌تر تکیه می‌کند.",
		links: ["iskandar", "anushirvan"]
	},
	{
		id: "anushirvan",
		name: "انوشیروان",
		era: "history",
		role: "داد",
		summary: "خسرو اول. در سنت ایرانی به داد شهرت دارد. اطلس این شهرت را تکرار می‌کند و سند تازه نمی‌سازد.",
		links: ["ardeshir", "yazdgerd"]
	},
	{
		id: "yazdgerd",
		name: "یزدگرد",
		era: "history",
		role: "پایان کتاب",
		summary: "یزدگرد سوم، آخرین پادشاه ساسانی در روایت فردوسی. شاهنامه با فروپاشی این دوره بسته می‌شود.",
		links: ["anushirvan"]
	}
];
var surahs = [
	{
		id: "fatiha",
		n: 1,
		name: "فاتحه",
		ayah: 7,
		place: "makki",
		placeNote: "قول رایج",
		about: "سورهٔ گشایش. کوتاه، و در نماز هر روز خوانده می‌شود."
	},
	{
		id: "baqara",
		n: 2,
		name: "بقره",
		ayah: 286,
		place: "madani",
		about: "بلندترین سوره. مدنی است و موضوع‌هایش گسترده."
	},
	{
		id: "imran",
		n: 3,
		name: "آل عمران",
		ayah: 200,
		place: "madani",
		about: "سورهٔ مدنی. در ترتیب مصحف پس از بقره آمده است."
	},
	{
		id: "nisa",
		n: 4,
		name: "نساء",
		ayah: 176,
		place: "madani",
		about: "سورهٔ مدنی. نامش به احکام و نسبت‌های خانوادگی اشاره دارد."
	},
	{
		id: "maida",
		n: 5,
		name: "مائده",
		ayah: 120,
		place: "madani",
		about: "از سوره‌های مدنیِ متأخر در ترتیب نزول، بنابر اقوال رایج."
	},
	{
		id: "anam",
		n: 6,
		name: "انعام",
		ayah: 165,
		place: "makki",
		about: "سورهٔ مکی. در مصحف پس از مائده نشسته، ولی از نظر نزول مکی دانسته می‌شود."
	},
	{
		id: "araf",
		n: 7,
		name: "اعراف",
		ayah: 206,
		place: "makki",
		about: "از سوره‌های بلند مکی. نامش از اعراف آمده است."
	},
	{
		id: "yusuf",
		n: 12,
		name: "یوسف",
		ayah: 111,
		place: "makki",
		about: "روایت یوسف. یکی از یکدست‌ترین سوره‌ها از نظر داستان."
	},
	{
		id: "isra",
		n: 17,
		name: "اسراء",
		ayah: 111,
		place: "makki",
		about: "سورهٔ مکی. با یاد معراج آغاز می‌شود."
	},
	{
		id: "kahf",
		n: 18,
		name: "کهف",
		ayah: 110,
		place: "makki",
		about: "سورهٔ مکی. چند داستان در آن کنار هم آمده‌اند، از جمله اصحاب کهف."
	},
	{
		id: "maryam",
		n: 19,
		name: "مریم",
		ayah: 98,
		place: "makki",
		about: "سورهٔ مکی. مریم و عیسی در آن جایگاه روشن دارند."
	},
	{
		id: "taha",
		n: 20,
		name: "طه",
		ayah: 135,
		place: "makki",
		about: "سورهٔ مکی. بخش مهمی از آن روایت موسی است."
	},
	{
		id: "nur",
		n: 24,
		name: "نور",
		ayah: 64,
		place: "madani",
		about: "سورهٔ مدنی. نامش از آیهٔ نور گرفته شده است."
	},
	{
		id: "yasin",
		n: 36,
		name: "یس",
		ayah: 83,
		place: "makki",
		about: "سورهٔ مکی. در فرهنگ عمومی فارسی بسیار خوانده می‌شود."
	},
	{
		id: "fath",
		n: 48,
		name: "فتح",
		ayah: 29,
		place: "madani",
		about: "سورهٔ مدنی و کوتاه‌تر از سوره‌های آغاز مصحف."
	},
	{
		id: "hujurat",
		n: 49,
		name: "حجرات",
		ayah: 18,
		place: "madani",
		about: "سورهٔ مدنی. ادب اجتماعی در آن برجسته است."
	},
	{
		id: "rahman",
		n: 55,
		name: "الرحمن",
		ayah: 78,
		place: "makki",
		about: "سورهٔ رحمان. ترجیع معروفش ساختار سوره را نگه می‌دارد."
	},
	{
		id: "waqia",
		n: 56,
		name: "واقعه",
		ayah: 96,
		place: "makki",
		about: "سورهٔ مکی. از قیامت و دسته‌بندی مردم می‌گوید."
	},
	{
		id: "mulk",
		n: 67,
		name: "ملک",
		ayah: 30,
		place: "makki",
		about: "سورهٔ مکی. در فرهنگ شیعی اغلب شب‌ها خوانده می‌شود."
	},
	{
		id: "naba",
		n: 78,
		name: "نبأ",
		ayah: 40,
		place: "makki",
		about: "آغاز جزء عم. خبر بزرگ، محور آغاز سوره است."
	},
	{
		id: "duha",
		n: 93,
		name: "ضحی",
		ayah: 11,
		place: "makki",
		about: "سورهٔ کوتاه مکی."
	},
	{
		id: "sharh",
		n: 94,
		name: "شرح",
		ayah: 8,
		place: "makki",
		about: "سورهٔ کوتاه مکی، پس از ضحی."
	},
	{
		id: "kawthar",
		n: 108,
		name: "کوثر",
		ayah: 3,
		place: "makki",
		about: "کوتاه‌ترین سوره در شمار آیات."
	},
	{
		id: "nasr",
		n: 110,
		name: "نصر",
		ayah: 3,
		place: "madani",
		about: "سورهٔ کوتاه مدنی. از واپسین سوره‌ها در ترتیب نزول دانسته می‌شود."
	},
	{
		id: "ikhlas",
		n: 112,
		name: "اخلاص",
		ayah: 4,
		place: "makki",
		about: "چهار آیه دربارهٔ توحید. متن آیه در این نسخه نیامده است."
	},
	{
		id: "falaq",
		n: 113,
		name: "فلق",
		ayah: 5,
		place: "makki",
		about: "یکی از دو سورهٔ پایانی مصحف."
	},
	{
		id: "nas",
		n: 114,
		name: "ناس",
		ayah: 6,
		place: "makki",
		about: "آخرین سورهٔ مصحف در ترتیب رایج."
	}
];
var yazdPhaseLabel = {
	before: "پیش از فرمان",
	after: "شکل‌گیری نهضت",
	assembly: "انجمن و مجلس",
	pressure: "فشار و خشونت"
};
var yazdEvents = [
	{
		id: "governors",
		phase: "before",
		title: "حاکمان و مالیات اضافه",
		body: "در سال‌های پیش از فرمان مشروطه، حاکمان یزد با گرفتن مالیات اضافه بر مردم سخت می‌گرفتند. شکایت اغلب به بست‌نشینی و تحصن می‌رسید و حاکم بعدی روش دیگری برای همان فشار پیدا می‌کرد."
	},
	{
		id: "famine",
		phase: "before",
		title: "قحطی، خشکسالی، وبا",
		body: "قحطی و خشکسالی و شیوع وبا بر فشار سیاسی سوار بود. این صفحه علت‌ها را یکی نمی‌کند؛ فقط کنار هم می‌گذارد تا خواننده ببیند بحران تک‌علتی روایت نشده است."
	},
	{
		id: "minority",
		phase: "before",
		title: "فشار بر زرتشتیان",
		body: "زرتشتیان یزد در این دوره تاوان سنگینی می‌دادند. در نسخهٔ کامل اطلس، این مدخل باید با سند محلی و روایت خود جامعه دقیق شود، نه با یک جملهٔ کلی."
	},
	{
		id: "decree",
		phase: "after",
		title: "پس از فرمان مشروطیت",
		body: "فرمان مشروطیت در مرداد ۱۲۸۵ امضا شد. پس از آن، مشروطه‌خواهی در یزد شکل گرفت. حاج محمدتقی مازار در این نهضت نقش برجسته‌ای داشت."
	},
	{
		id: "zoroastrians",
		phase: "after",
		title: "زرتشتیان و مشروطه",
		body: "زرتشتیان یزد طرفدار مشروطه بودند. حاکمان اما عمدتاً همان چهره‌های پیشین ماندند و شهر به صرفِ فرمان آرام نشد."
	},
	{
		id: "tax",
		phase: "assembly",
		title: "اعتراض به مالیات",
		body: "اعتراض عمومی مردم یزد به تصویب مالیات، از گره‌های این دهه است. اطلس آن را جدا از خشونت‌های بعدی نشان می‌دهد تا با آن‌ها یکی دیده نشود."
	},
	{
		id: "anjoman",
		phase: "assembly",
		title: "انجمن ولایتی",
		body: "تشکیل انجمن ولایتی یزد، صورت محلیِ نهاد مشروطه بود. این مدخل وجود انجمن را ثبت می‌کند و صورتجلسه‌هایش را — که این‌جا نیستند — وعدهٔ نسخهٔ بعد می‌داند."
	},
	{
		id: "majles",
		phase: "assembly",
		title: "نماینده در دورهٔ اول مجلس",
		body: "یزد برای دورهٔ اول مجلس شورای ملی نماینده تعیین کرد. نام و آرای دقیق باید از صورتمجلس بیاید؛ این نسخه فقط جای مدخل را نگه داشته است."
	},
	{
		id: "deaths",
		phase: "pressure",
		title: "مازار و پرویز شاهجهان",
		body: "درگیری‌ها به کشته‌شدن حاج محمدتقی مازار و ترور پرویز شاهجهان، تاجر زرتشتی، انجامید. این دو واقعه را نباید در یک عنوانِ مبهم گم کرد."
	},
	{
		id: "bandits",
		phase: "pressure",
		title: "محاصرهٔ دزدان فراغه‌ای",
		body: "یزد در همین دوره به دست گروهی که در پژوهش‌ها دزدان فراغه‌ای خوانده شده‌اند محاصره شد. جزئیات نظامی این مدخل ناقص است و باید ناقص بماند تا پر نشود از حدس."
	},
	{
		id: "bakhtiari",
		phase: "pressure",
		title: "دورهٔ سران بختیاری",
		body: "در زمان حکومت سران بختیاری بر یزد، شهر به دست نظامیان بختیاری چپاول شد. این جمله از جمع‌بندی پژوهش‌های منتشرشده آمده، نه از یک خاطرهٔ شفاهی در استودیو."
	},
	{
		id: "farrokhi",
		phase: "pressure",
		title: "فرخی یزدی",
		body: "توقیف فرخی یزدی و دوخته‌شدن دهان او از وقایع ثبت‌شدهٔ همین فضا است. شاعر را این‌جا به نماد تقلیل نداده‌ایم؛ فقط واقعه را در خط زمان گذاشته‌ایم."
	}
];
var atlasMeta = {
	shahnameh: {
		title: "اطلس شاهنامه",
		kicker: "از کیومرث تا یزدگرد",
		lede: "یک صفحه برای گم نشدن میان اسم‌ها. سه دوران، چند شخصیت، و نسبت‌هایی که با کلیک عوض می‌شوند. شعر فردوسی این‌جا بازنویسی نشده است."
	},
	quran: {
		title: "اطلس قرآن",
		kicker: "نمایه، نه متن",
		lede: "این صفحه رابط یک اطلس است، نه قرآن و نه تفسیر. آیه نیاورده‌ایم تا جمله‌ای به‌اشتباه نقل نشود. نسخهٔ قابل‌نشر باید متن معتبر و بازبینی متخصص داشته باشد."
	},
	yazd: {
		title: "اطلس مشروطهٔ یزد",
		kicker: "دههٔ نخست",
		lede: "انقلاب این‌جا یعنی مشروطه، همان‌طور که در پژوهش تاریخ یزد به کار رفته است. وقایع از جمع‌بندی مقالات منتشرشده آمده. این نسخه نمایشی است و جای پانویس را نمی‌گیرد."
	}
};
function isAtlasSlug(value) {
	return value === "shahnameh" || value === "quran" || value === "yazd";
}
var $$splitNotFoundComponentImporter$1 = () => import("../_slug-Cb6ZcWbg.mjs");
var $$splitComponentImporter$2 = () => import("../_slug-BldeS0PD.mjs");
var Route$2 = createFileRoute("/atlas/$slug")({
	loader: ({ params }) => {
		if (!isAtlasSlug(params.slug)) throw notFound();
		return { slug: params.slug };
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${atlasMeta[loaderData.slug].title} — استودیو حرکت` : "استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
var $$splitComponentImporter$1 = () => import("./work-D3eZczSE.mjs");
var Route$1 = createFileRoute("/work/")({
	head: () => ({ meta: [{ title: "کار — استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var disciplineLabel = {
	video: "ویدیو",
	graphics: "گرافیک",
	ai: "هوش مصنوعی"
};
var faDigits = [
	"۰",
	"۱",
	"۲",
	"۳",
	"۴",
	"۵",
	"۶",
	"۷",
	"۸",
	"۹"
];
function faNum(value) {
	return String(value).replace(/\d/g, (digit) => faDigits[Number(digit)] ?? digit);
}
var projects = [
	{
		slug: "kaghaz",
		title: "هویت متحرک کافهٔ کاغذ",
		client: "کافهٔ کاغذ",
		year: "۱۴۰۴",
		discipline: "video",
		kind: "motion",
		kindLabel: "موشن‌گرافی",
		summary: "هشت ثانیه برای علامت. نه یک فیلم بلند که کسی تا آخر نبیند.",
		problem: "علامت روی لیوان آرام بود و در تصویر می‌لرزید. کافه علامت دوم نمی‌خواست.",
		made: "یک سیستم حرکت برای علامت، زیرنویس و پایان. سه قاب: استوری، سایت، تابلوی داخل سالن.",
		role: "طراحی حرکت و کارگردانی"
	},
	{
		slug: "khat",
		title: "عناوین نمایش خط",
		client: "تماشاخانهٔ خط",
		year: "۱۴۰۳",
		discipline: "video",
		kind: "motion",
		kindLabel: "موشن‌گرافی",
		summary: "سکانس آغاز، پیش از آنکه بازیگر وارد شود.",
		problem: "عنوان نمایش با پوستر قاطی بود. تماشاگر نمی‌دانست کی تمام شده و کی شروع.",
		made: "چهل ثانیه عنوان روی پس‌زمینهٔ کاغذ. نام‌ها با همان ریتم پوستر، فقط در زمان.",
		role: "طراحی عنوان"
	},
	{
		slug: "noh",
		title: "تیزر ساعت نُه",
		client: "ساعت نُه",
		year: "۱۴۰۴",
		discipline: "video",
		kind: "teaser",
		kindLabel: "تیزر و کلیپ",
		summary: "سی ثانیه. محصول دیده می‌شود، شعار نه.",
		problem: "تیزر قبلی ویژگی می‌شمرد. خریدار ویژگی نمی‌خواست؛ می‌خواست ساعت را روی مچ ببیند.",
		made: "یک نمای پیوسته از جعبه تا مچ، با یک برش. صدا: تیک، نه موسیقیِ آماده.",
		role: "کارگردانی و تدوین"
	},
	{
		slug: "aram",
		title: "کلیپ آب آرام",
		client: "آب آرام",
		year: "۱۴۰۳",
		discipline: "video",
		kind: "teaser",
		kindLabel: "تیزر و کلیپ",
		summary: "کمپین تابستان، بدون قطرهٔ درشت و بدون لبخندِ اجباری.",
		problem: "بازار آب معدنی شلوغ است. فریاد زدن بطری را خاص نمی‌کند.",
		made: "چهار کلیپ شش‌ثانیه‌ای برای فضای شهری و یک نسخهٔ سی‌ثانیه‌ای برای سایت.",
		role: "ایده، فیلم‌برداری، تدوین"
	},
	{
		slug: "karkhane",
		title: "کارخانهٔ خاموش",
		client: "بنیاد بافت",
		year: "۱۴۰۴",
		discipline: "video",
		kind: "documentary",
		kindLabel: "مستند",
		summary: "دوازده دقیقه دربارهٔ یک کارخانهٔ نساجی که هنوز سقف دارد و شیفت ندارد.",
		problem: "گزارش‌های قبلی یا نوستالژی بودند یا شکایت. هیچ‌کدام ساختمان را نشان نمی‌داد.",
		made: "مستند کوتاه مشاهده‌ای. مصاحبه کم، فضا زیاد. نام آدم‌ها با اجازه آمده است.",
		role: "کارگردانی"
	},
	{
		slug: "kuche",
		title: "یک کوچه",
		client: "نشر کویرک",
		year: "۱۴۰۲",
		discipline: "video",
		kind: "documentary",
		kindLabel: "مستند",
		summary: "هشت دقیقه با یک کوچه در یزد، از صبح تا وقتی سایه برمی‌گردد.",
		problem: "کتاب عکس کوچه منتشر شده بود و فیلم معرفی‌اش شبیه آگهی گردشگری شده بود.",
		made: "نسخهٔ ساکت. یک گوینده، چهار جمله. بقیه را کوچه می‌گوید.",
		role: "تدوین و صدا"
	},
	{
		slug: "hashiye",
		title: "هویت کتابفروشی حاشیه",
		client: "کتابفروشی حاشیه",
		year: "۱۴۰۴",
		discipline: "graphics",
		kind: "identity",
		kindLabel: "هویت",
		summary: "علامت، تابلو، رسید و نشانهٔ قفسه. یک خانواده، چهار سطح.",
		problem: "فروشگاه آنلاین و مغازه دو چهره داشتند. مشتری فکر می‌کرد دو جا است.",
		made: "هویت مینیمال با یک خطِ حاشیه که هم روی کتاب می‌نشیند هم در هدر سایت.",
		role: "هویت بصری"
	},
	{
		slug: "jome",
		title: "پوستر جمعه‌های کوتاه",
		client: "جمعه‌های کوتاه",
		year: "۱۴۰۳",
		discipline: "graphics",
		kind: "campaign",
		kindLabel: "کمپین",
		summary: "ده پوستر برای ده جمعه. هر کدام یک جمله و یک ساعت.",
		problem: "برنامهٔ سخنرانی‌ها در استوری گم می‌شد. مخاطب ساعت را اشتباه می‌آمد.",
		made: "سیستم پوستر ثابت: جمله بزرگ، ساعت در یک جا، نام مهمان کوچک. چاپ و دیجیتال از یک فایل.",
		role: "طراحی کمپین"
	},
	{
		slug: "bam",
		title: "بستهٔ چای بام",
		client: "چای بام",
		year: "۱۴۰۴",
		discipline: "graphics",
		kind: "print",
		kindLabel: "نشر و بسته",
		summary: "جعبه، برگهٔ دم‌کردن، و یک کارت که دستور را شلوغ نمی‌کند.",
		problem: "بسته‌بندی قبلی سه فونت و دو تصویر کوه داشت. محصول چای بود، نه سفرنامه.",
		made: "یک خانوادهٔ بسته برای سه محصول. رنگ از خودِ برگ. متن، چهار خط.",
		role: "بسته‌بندی"
	},
	{
		slug: "miz",
		title: "میز",
		client: "استودیو حرکت",
		year: "۱۴۰۴",
		discipline: "ai",
		kind: "game",
		kindLabel: "بازی",
		summary: "بازی کوتاه چیدن سه برگ روی میز. گربه هم یکی از خانه‌هاست.",
		problem: "نمونه‌ای لازم بود که نشان بدهد بازی برای ما هیاهو نیست؛ یک قاعدهٔ روشن است.",
		made: "یک نمونهٔ قابل‌بازی. چهار خانه، سه سند، یک گربه. بردن یعنی ترتیب درست.",
		role: "طراحی و ساخت نمونه",
		demo: {
			to: "/ai",
			hash: "miz",
			label: "بازی روی میز"
		}
	},
	{
		slug: "shahnameh",
		title: "اطلس شاهنامه",
		client: "طرح داخلی استودیو",
		year: "۱۴۰۴",
		discipline: "ai",
		kind: "atlas",
		kindLabel: "اطلس",
		summary: "چهره‌ها و نسبت‌ها، از اسطوره تا پایان کتاب، در یک صفحهٔ قابل‌جستجو.",
		problem: "شاهنامه برای خیلی‌ها یا شعرِ طولانی است یا اسم رستم. میان این دو، نقشه کم است.",
		made: "اطلس نمایشی: سه دوران، مدخل شخصیت، نسبت‌ها به صورت لینک نه تصویر خیالی.",
		role: "ساختار و رابط",
		demo: {
			to: "/atlas/$slug",
			slug: "shahnameh",
			label: "گشودن اطلس"
		}
	},
	{
		slug: "quran-atlas",
		title: "اطلس قرآن",
		client: "طرح داخلی استودیو",
		year: "۱۴۰۴",
		discipline: "ai",
		kind: "atlas",
		kindLabel: "اطلس",
		summary: "نمایهٔ ساختاری سوره‌ها. بدون نقل آیه، تا چیزی به‌اشتباه نوشته نشود.",
		problem: "اطلس متن مقدس اگر شتاب‌زده ساخته شود خطرناک است. اول باید مرزش روشن باشد.",
		made: "صفحهٔ تعاملی برای مرور شماره، نام، تعداد آیه و مکی یا مدنی بودن. متن آیه عمداً نیست.",
		role: "ساختار و رابط",
		demo: {
			to: "/atlas/$slug",
			slug: "quran",
			label: "گشودن اطلس"
		}
	},
	{
		slug: "yazd",
		title: "اطلس مشروطهٔ یزد",
		client: "طرح داخلی استودیو",
		year: "۱۴۰۴",
		discipline: "ai",
		kind: "atlas",
		kindLabel: "اطلس",
		summary: "دههٔ نخست مشروطه در یزد، به صورت خط زمان قابل‌فیلتر.",
		problem: "وقایع این دوره پراکنده‌اند: مالیات، انجمن، خشونت، شعر. خواننده رشته را گم می‌کند.",
		made: "اطلس نمایشی با چهار فصل. ارجاع پژوهشی جای سند رسمی را نگرفته است.",
		role: "پژوهش نمایشی و رابط",
		demo: {
			to: "/atlas/$slug",
			slug: "yazd",
			label: "گشودن اطلس"
		}
	},
	{
		slug: "barg",
		title: "برگ",
		client: "استودیو حرکت",
		year: "۱۴۰۴",
		discipline: "ai",
		kind: "software",
		kindLabel: "نرم‌افزار",
		summary: "یک صفحه از سه جمله ساخته می‌شود: موضوع، مخاطب، محدودیت.",
		problem: "جلسه‌ها با متن بلند شروع می‌شوند. صفحهٔ کار باید زودتر از صورتجلسه وجود داشته باشد.",
		made: "ابزار کوچک برگ. همان لحظه که جمله را عوض کنید، صفحه عوض می‌شود. مدل زبانی پشتش نیست.",
		role: "طراحی محصول",
		demo: {
			to: "/ai",
			hash: "barg",
			label: "ساختن یک برگ"
		}
	}
];
function getProject(slug) {
	return projects.find((item) => item.slug === slug);
}
function byDiscipline(discipline) {
	return projects.filter((item) => item.discipline === discipline);
}
var cats = [
	{
		id: "desk",
		src: "/cats/desk.jpg",
		video: "/cats/desk.mp4",
		name: "خاکستری",
		place: "میز جلو",
		caption: "معمولاً بی‌حرکت است. تا وقتی فیلم لازم شود."
	},
	{
		id: "cream",
		src: "/cats/cream.jpg",
		name: "کرم",
		place: "دیوار",
		caption: "برای قاب ثابت. حرکت این یکی ادعا است، واقعیت نه."
	},
	{
		id: "black",
		src: "/cats/black.jpg",
		name: "سیاه",
		place: "نیمرخ",
		caption: "به هویت بصری می‌آید. به استوری کمتر."
	},
	{
		id: "tabby",
		src: "/cats/tabby.jpg",
		video: "/cats/tabby.mp4",
		name: "راه‌راه",
		place: "کف",
		caption: "دو قدم برمی‌دارد و می‌ایستد. موشن همین است، اگر صادق باشد."
	},
	{
		id: "point",
		src: "/cats/point.jpg",
		name: "پنجره",
		place: "نور",
		caption: "به بیرون نگاه می‌کند، نه به دوربین. قابل احترام است."
	},
	{
		id: "ginger",
		src: "/cats/ginger.jpg",
		name: "زنجبیلی",
		place: "روی کاغذ",
		caption: "دلیل تأخیر بعضی فایل‌ها. در بازی میز هم همان نقش را دارد."
	}
];
var $$splitNotFoundComponentImporter = () => import("../_slug-DCexTf-w.mjs");
var $$splitComponentImporter = () => import("../_slug-DLvJl-QZ.mjs");
var Route = createFileRoute("/work/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return project;
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} — استودیو حرکت` : "استودیو حرکت" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AboutRoute = Route$8.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$10
});
var AiRoute = Route$7.update({
	id: "/ai",
	path: "/ai",
	getParentRoute: () => Route$10
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$10
});
var GraphicsRoute = Route$5.update({
	id: "/graphics",
	path: "/graphics",
	getParentRoute: () => Route$10
});
var VideoRoute = Route$4.update({
	id: "/video",
	path: "/video",
	getParentRoute: () => Route$10
});
var WorkRouteRoute = Route$3.update({
	id: "/work",
	path: "/work",
	getParentRoute: () => Route$10
});
var AtlasSlugRoute = Route$2.update({
	id: "/atlas/$slug",
	path: "/atlas/$slug",
	getParentRoute: () => Route$10
});
var WorkIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => WorkRouteRoute
});
var WorkRouteRouteChildren = {
	WorkSlugRoute: Route.update({
		id: "/$slug",
		path: "/$slug",
		getParentRoute: () => WorkRouteRoute
	}),
	WorkIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	WorkRouteRoute: WorkRouteRoute._addFileChildren(WorkRouteRouteChildren),
	AboutRoute,
	AiRoute,
	ContactRoute,
	GraphicsRoute,
	VideoRoute,
	AtlasSlugRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { disciplineLabel as a, Route$2 as c, figures as d, surahs as f, cats as i, atlasMeta as l, yazdPhaseLabel as m, Route as n, faNum as o, yazdEvents as p, byDiscipline as r, projects as s, router_exports as t, eraLabel as u };

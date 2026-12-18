import { r as __toESM } from "./_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { c as Route$2, d as figures, f as surahs, l as atlasMeta, m as yazdPhaseLabel, o as faNum, p as yazdEvents, u as eraLabel } from "./_ssr/router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-BldeS0PD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useRead(slug) {
	const key = `harcat-read-${slug}`;
	const [read, setRead] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const raw = localStorage.getItem(key);
		if (!raw) return;
		try {
			const data = JSON.parse(raw);
			if (!Array.isArray(data)) return;
			setRead(data.filter((item) => typeof item === "string"));
		} catch {}
	}, [key]);
	return {
		read,
		mark: (0, import_react.useCallback)((id) => {
			setRead((prev) => {
				if (prev.includes(id)) return prev;
				const next = [...prev, id];
				localStorage.setItem(key, JSON.stringify(next));
				return next;
			});
		}, [key])
	};
}
function AtlasPage() {
	const { slug } = Route$2.useLoaderData();
	const meta = atlasMeta[slug];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/ai",
				className: "inline-flex min-h-11 items-center text-sm text-muted",
				children: "هوش مصنوعی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: meta.kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-4xl font-semibold md:text-6xl",
				children: meta.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-2xl leading-8 text-muted",
				children: meta.lede
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10",
				children: [
					slug === "shahnameh" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shahnameh, {}) : null,
					slug === "quran" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quran, {}) : null,
					slug === "yazd" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yazd, {}) : null
				]
			})
		]
	});
}
function Shahnameh() {
	const { read, mark } = useRead("shahnameh");
	const [era, setEra] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [current, setCurrent] = (0, import_react.useState)(figures[8]?.id ?? "rostam");
	const list = (0, import_react.useMemo)(() => {
		return figures.filter((figure) => {
			const eraOk = era === "all" || figure.era === era;
			const q = query.trim();
			const textOk = q.length === 0 || figure.name.includes(q) || figure.role.includes(q);
			return eraOk && textOk;
		});
	}, [era, query]);
	const active = figures.find((figure) => figure.id === current) ?? list[0];
	(0, import_react.useEffect)(() => {
		if (active) mark(active.id);
	}, [active, mark]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Explorer, {
		readCount: read.length,
		total: figures.length,
		filters: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: era === "all",
				onClick: () => setEra("all"),
				children: "همه"
			}),
			Object.keys(eraLabel).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: era === key,
				onClick: () => setEra(key),
				children: eraLabel[key]
			}, key)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
				value: query,
				onChange: setQuery,
				placeholder: "نام یا نقش"
			})
		] }),
		list: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "کسی با این نام در این نسخه نیست."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "max-h-[28rem] space-y-1 overflow-auto",
			children: list.map((figure) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCurrent(figure.id),
				className: "flex min-h-11 w-full items-center justify-between rounded-2xl px-3 text-start " + (figure.id === active?.id ? "bg-fg text-bg" : "hover:bg-bg"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: figure.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: figure.id === active?.id ? "text-bg/80" : "text-muted",
					children: read.includes(figure.id) ? "خوانده" : eraLabel[figure.era]
				})]
			}) }, figure.id))
		}),
		detail: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: eraLabel[active.era]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl font-semibold",
				children: active.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-accent",
				children: active.role
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-8",
				children: active.summary
			}),
			active.links.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "نسبت"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: active.links.map((id) => {
						const linked = figures.find((figure) => figure.id === id);
						if (!linked) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setCurrent(id);
								setEra("all");
								setQuery("");
							},
							className: "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm",
							children: linked.name
						}, id);
					})
				})]
			}) : null
		] }) : null
	});
}
function Quran() {
	const { read, mark } = useRead("quran");
	const [place, setPlace] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [current, setCurrent] = (0, import_react.useState)(surahs[0]?.id ?? "fatiha");
	const list = (0, import_react.useMemo)(() => {
		return surahs.filter((surah) => {
			const placeOk = place === "all" || surah.place === place;
			const q = query.trim();
			const textOk = q.length === 0 || surah.name.includes(q) || faNum(surah.n).includes(q) || String(surah.n).includes(q);
			return placeOk && textOk;
		});
	}, [place, query]);
	const active = surahs.find((surah) => surah.id === current) ?? list[0];
	(0, import_react.useEffect)(() => {
		if (active) mark(active.id);
	}, [active, mark]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Explorer, {
		readCount: read.length,
		total: surahs.length,
		filters: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: place === "all",
				onClick: () => setPlace("all"),
				children: "همه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: place === "makki",
				onClick: () => setPlace("makki"),
				children: "مکی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				active: place === "madani",
				onClick: () => setPlace("madani"),
				children: "مدنی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
				value: query,
				onChange: setQuery,
				placeholder: "نام یا شماره"
			})
		] }),
		list: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid max-h-[28rem] grid-cols-2 gap-2 overflow-auto sm:grid-cols-3",
			children: list.map((surah) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCurrent(surah.id),
				className: "flex min-h-16 w-full flex-col justify-center rounded-2xl border px-3 text-start " + (surah.id === active?.id ? "border-fg bg-fg text-bg" : "border-line"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs tabular-nums",
					children: faNum(surah.n)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: surah.name
				})]
			}) }, surah.id))
		}),
		detail: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"سورهٔ ",
					faNum(active.n),
					" از مصحف"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl font-semibold",
				children: active.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "آیات"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 tabular-nums",
					children: faNum(active.ayah)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted",
					children: "مکان نزول"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
					className: "mt-1",
					children: [active.place === "makki" ? "مکی" : "مدنی", active.placeNote ? ` · ${active.placeNote}` : ""]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-8",
				children: active.about
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: read.includes(active.id) ? "این مدخل را در همین مرورگر باز کرده‌اید." : "هنوز این مدخل را باز نکرده بودید."
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "سوره‌ای با این جستجو در برگزیده‌ها نیست."
		})
	});
}
function Yazd() {
	const { read, mark } = useRead("yazd");
	const [phase, setPhase] = (0, import_react.useState)("all");
	const [current, setCurrent] = (0, import_react.useState)(yazdEvents[0]?.id ?? "governors");
	const list = yazdEvents.filter((event) => phase === "all" || event.phase === phase);
	const active = yazdEvents.find((event) => event.id === current) ?? list[0];
	(0, import_react.useEffect)(() => {
		if (active) mark(active.id);
	}, [active, mark]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Explorer, {
		readCount: read.length,
		total: yazdEvents.length,
		filters: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			active: phase === "all",
			onClick: () => setPhase("all"),
			children: "همه"
		}), Object.keys(yazdPhaseLabel).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			active: phase === key,
			onClick: () => setPhase(key),
			children: yazdPhaseLabel[key]
		}, key))] }),
		list: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "max-h-[28rem] space-y-3 overflow-auto",
			children: list.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCurrent(event.id),
				className: "w-full rounded-2xl border px-4 py-3 text-start " + (event.id === active?.id ? "border-fg bg-fg text-bg" : "border-line"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs tabular-nums",
						children: faNum(index + 1)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block font-medium",
						children: event.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-xs " + (event.id === active?.id ? "text-bg/80" : "text-muted"),
						children: [yazdPhaseLabel[event.phase], read.includes(event.id) ? " · خوانده" : ""]
					})
				]
			}) }, event.id))
		}),
		detail: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: yazdPhaseLabel[active.phase]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl font-semibold",
				children: active.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-8",
				children: active.body
			})
		] }) : null
	});
}
function Explorer({ filters, list, detail, readCount, total }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: filters
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-muted tabular-nums",
			children: [
				faNum(readCount),
				" از ",
				faNum(total),
				" مدخل در این مرورگر باز شده است."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass rounded-3xl p-3",
				children: list
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
				className: "glass rounded-3xl p-6 lg:sticky lg:top-24",
				children: detail
			})]
		})
	] });
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": active,
		onClick,
		className: "inline-flex min-h-11 items-center rounded-full px-4 text-sm " + (active ? "bg-fg text-bg" : "border border-line text-muted"),
		children
	});
}
function Search({ value, onChange, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		value,
		onChange: (event) => onChange(event.target.value),
		placeholder,
		"aria-label": placeholder,
		className: "min-h-11 w-full rounded-full border border-line bg-bg px-4 text-base outline-none focus-visible:border-accent sm:w-52"
	});
}
export { AtlasPage as component };

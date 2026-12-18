import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as ProjectList } from "./project-list-4ZYWXESS.mjs";
import { r as byDiscipline } from "./router-CD5Xreqx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ai-CC2Iicoi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Barg() {
	const [topic, setTopic] = (0, import_react.useState)("اطلس شاهنامه برای مخاطب عمومی");
	const [who, setWho] = (0, import_react.useState)("خواننده‌ای که دانشگاهی نیست");
	const [limit, setLimit] = (0, import_react.useState)("بدون نقل شعر بلند؛ هر مدخل حداکثر شش خط");
	const empty = topic.trim().length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: (event) => event.preventDefault(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "موضوع",
					value: topic,
					onChange: setTopic
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مخاطب",
					value: who,
					onChange: setWho
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "محدودیت",
					value: limit,
					onChange: setLimit
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-6 text-muted",
					children: "برگ مدل زبانی ندارد. همان جمله‌ای که می‌نویسید روی صفحه می‌نشیند. اگر بعداً هوش به آن اضافه شود، این قاب همان قاب است."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "glass min-h-72 rounded-3xl p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				dir: "ltr",
				children: "harcat / barg"
			}), empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 text-2xl font-semibold",
				children: "موضوع خالی است. گربه هم روی کاغذ خوابیده."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 text-3xl font-semibold",
				children: topic
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-8 space-y-4 text-sm leading-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "مخاطب"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: who || "—" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "محدودیت"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: limit || "—" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: "حرکت پیشنهادی"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "یک صفحه، یک مسیر، بدون مقدمهٔ اضافه." })] })
				]
			})] })]
		})]
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			onChange: (event) => onChange(event.target.value),
			className: "mt-2 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base outline-none focus-visible:border-accent"
		})]
	});
}
var labels = {
	brief: "خلاصه",
	cut: "نسخه",
	deliver: "تحویل",
	cat: "گربه"
};
var initial = [
	"cut",
	"cat",
	"deliver",
	"brief"
];
function solved(slots) {
	return slots[0] === "brief" && slots[1] === "cut" && slots[2] === "deliver" && slots[3] === "cat";
}
function scramble() {
	const items = [
		"brief",
		"cut",
		"deliver",
		"cat"
	];
	for (let index = items.length - 1; index > 0; index -= 1) {
		const swap = Math.floor(Math.random() * (index + 1));
		const current = items[index] ?? "cat";
		items[index] = items[swap] ?? "cat";
		items[swap] = current;
	}
	if (solved(items)) return scramble();
	return items;
}
function Desk() {
	const [slots, setSlots] = (0, import_react.useState)(initial);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("سه برگ باید به ترتیب بنشینند. گربه آخر می‌ایستد، نه وسط جمله.");
	const won = solved(slots);
	function onSlot(index) {
		if (won) return;
		if (picked === null) {
			setPicked(index);
			return;
		}
		if (picked === index) {
			setPicked(null);
			return;
		}
		setSlots((prev) => {
			const next = [...prev];
			const from = next[picked] ?? "cat";
			next[picked] = next[index] ?? "cat";
			next[index] = from;
			return next;
		});
		setPicked(null);
		setNote("جابه‌جا شد.");
	}
	function askCat() {
		if (won) return;
		setSlots((prev) => {
			const from = prev.indexOf("cat");
			let to = from;
			while (to === from) to = Math.floor(Math.random() * prev.length);
			const next = [...prev];
			next[from] = next[to] ?? "brief";
			next[to] = "cat";
			return next;
		});
		setPicked(null);
		setNote("جابه‌جا شد. مؤدب بود، ولی هنوز گربه است.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass rounded-3xl p-5 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "نمونهٔ بازی"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1 text-2xl font-semibold",
					children: "میز"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-sm text-sm leading-6 text-muted",
					children: won ? "مرتب شد. گربه هم جا دارد." : note
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 md:grid-cols-4",
				children: slots.map((id, index) => {
					const active = picked === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSlot(index),
						"aria-pressed": active,
						className: "portrait flex flex-col justify-between rounded-2xl border p-3 text-start " + (active ? "border-accent bg-bg" : "border-line bg-bg"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted tabular-nums",
								children: index + 1
							}),
							id === "cat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/cats/ginger.jpg",
								alt: "گربهٔ زنجبیلی روی کاغذ",
								className: "h-24 w-full rounded-xl object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-medium",
								children: labels[id]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted",
								children: id === "cat" ? "ساکن موقت" : "سند"
							})
						]
					}, `${id}-${index}`);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: askCat,
					disabled: won,
					className: "inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent disabled:opacity-40",
					children: "گربه، لطفاً"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setSlots(scramble());
						setPicked(null);
						setNote("دوباره به‌هم ریخت. این بار هم قاعده همان است.");
					},
					className: "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm",
					children: "به‌هم ریختن"
				})]
			})
		]
	});
}
function AiPage() {
	const items = byDiscipline("ai");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "هوش مصنوعی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-4xl font-semibold md:text-6xl",
				children: "محصول، نه شعارِ مدل."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-2xl leading-8 text-muted",
				children: "سه زیرمجموعه: بازی، اطلس، نرم‌افزار. اطلس برای ما کتابی است با دامنهٔ وسیع که باید بشود یک صفحهٔ قابل‌گشتن. شاهنامه، قرآن، مشروطهٔ یزد نمونه‌های همین ایده‌اند."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/atlas/$slug",
						params: { slug: "shahnameh" },
						className: "glass rounded-3xl p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "اطلس"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-2xl font-semibold",
								children: "شاهنامه"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-6 text-muted",
								children: "شخصیت و نسبت، بدون تصویر خیالی."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/atlas/$slug",
						params: { slug: "quran" },
						className: "glass rounded-3xl p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "اطلس"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-2xl font-semibold",
								children: "قرآن"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-6 text-muted",
								children: "نمایهٔ ساختاری. آیه نقل نمی‌شود."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/atlas/$slug",
						params: { slug: "yazd" },
						className: "glass rounded-3xl p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "اطلس"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-2xl font-semibold",
								children: "مشروطهٔ یزد"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-6 text-muted",
								children: "خط زمان، با فصل‌های جدا."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "miz",
				className: "mt-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "barg",
				className: "mt-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "نرم‌افزار"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl font-semibold",
						children: "برگ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-sm leading-7 text-muted",
						children: "سه جمله وارد می‌کنید، یک صفحه بیرون می‌آید. اگر موضوع را پاک کنید، صفحه هم صادقانه خالی می‌شود."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Barg, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-6 text-2xl font-semibold",
					children: "نمونه‌ها"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectList, { items })]
			})
		]
	});
}
export { AiPage as component };

import { r as __toESM } from "../_runtime.mjs";
import { qt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as cats, s as projects } from "./router-CD5Xreqx.mjs";
import { t as Film } from "./film-BIXzc7sF.mjs";
import { t as ProjectList } from "./project-list-4ZYWXESS.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-C4q8VSTf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function hasVideo(cat) {
	return "video" in cat && typeof cat.video === "string";
}
function CatGrid() {
	const [moving, setMoving] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory",
		children: cats.map((cat) => {
			const video = hasVideo(cat) ? cat.video : void 0;
			const showVideo = moving === cat.id && video;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass w-72 shrink-0 snap-start overflow-hidden rounded-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative portrait bg-bg",
					children: showVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						className: "absolute inset-0 h-full w-full object-cover",
						autoPlay: true,
						muted: true,
						loop: true,
						playsInline: true,
						poster: cat.src,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
							src: video,
							type: "video/mp4"
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: cat.src,
						alt: `${cat.name}، ${cat.place}`,
						className: "absolute inset-0 h-full w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-medium",
								children: cat.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted",
								children: video ? "متحرک و ثابت" : "ثابت"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-6 text-muted",
							children: cat.caption
						}),
						video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center text-sm font-medium",
							onClick: () => setMoving((current) => current === cat.id ? null : cat.id),
							children: showVideo ? "برگرد به عکس" : "ببین حرکت را"
						}) : null
					]
				})]
			}, cat.id);
		})
	});
}
var featured = [
	"kaghaz",
	"noh",
	"karkhane",
	"hashiye",
	"shahnameh",
	"miz"
].map((slug) => projects.find((item) => item.slug === slug)).filter((item) => item !== void 0);
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-end md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "استودیو حرکت"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 text-5xl font-semibold leading-none md:text-7xl",
					children: "کار را کوتاه و درست حرکت می‌دهیم."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xl text-lg leading-8 text-muted",
					children: "ویدیو، گرافیک، و محصولِ هوش مصنوعی. رسمی هستیم. گاهی یک جمله اضافه می‌گوییم؛ آن هم به‌خاطر گربه."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/work",
						className: "inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm text-on-accent",
						children: "دیدن کارها"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm",
						children: "شروع گفتگو"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
				src: "/cats/desk.mp4",
				poster: "/cats/desk.jpg",
				label: "خاکستری، میز جلو. اگر ثابت می‌خواهید، دکمه همین‌جاست."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm leading-7 text-muted",
				children: "دامنه را harcat گذاشتیم. حرکت هست، گربه هم هست. توضیح بیشتری لازم نیست. زیر هر رشته، شکل کار مشخص است تا کسی مجبور نباشد حدس بزند."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Service, {
						href: "/video",
						index: "۰۱",
						title: "ویدیو",
						items: [
							"موشن‌گرافی",
							"تیزر و کلیپ",
							"مستند"
						],
						text: "اگر سی ثانیه کافی است، سی‌ویک ثانیه نمی‌سازیم."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Service, {
						href: "/graphics",
						index: "۰۲",
						title: "گرافیک",
						items: [
							"هویت",
							"کمپین",
							"نشر و بسته"
						],
						text: "کاغذ هنوز جدی است. صفحه هم باید همان‌قدر صریح باشد."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Service, {
						href: "/ai",
						index: "۰۳",
						title: "هوش مصنوعی",
						items: [
							"بازی",
							"اطلس",
							"نرم‌افزار"
						],
						text: "اطلس این‌جا یک کتاب گسترده است که به صفحهٔ تعاملی تبدیل می‌شود."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto mt-20 max-w-6xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-semibold",
					children: "کارِ انتخاب‌شده"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/work",
					className: "inline-flex min-h-11 items-center text-sm text-muted",
					children: "همه"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectList, { items: featured })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto mt-20 max-w-6xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-semibold",
					children: "سه اطلس"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-7 text-muted",
					children: "شاهنامه، قرآن، مشروطهٔ یزد. هر کدام یک صفحه است که موضوع را قابل‌گشتن می‌کند، نه یک مقالهٔ بلند."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasCard, {
						slug: "shahnameh",
						title: "شاهنامه",
						text: "سه دوران، شخصیت‌ها، نسبت‌ها."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasCard, {
						slug: "quran",
						title: "قرآن",
						text: "نمایهٔ ساختاری. بدون نقل آیه."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasCard, {
						slug: "yazd",
						title: "مشروطهٔ یزد",
						text: "خط زمان دههٔ نخست."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto mt-20 max-w-6xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex items-end justify-between gap-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl font-semibold",
					children: "ساکن‌های دفتر"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-lg text-sm leading-7 text-muted",
					children: "چند گربه، بعضی ثابت و بعضی در حرکت. فانتزی نیستند. در دفتر هستند، یا لااقل در قاب."
				})] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatGrid, {})]
		})
	] });
}
function Service({ href, index, title, items, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: href,
		className: "glass block rounded-3xl p-5 transition-colors hover:border-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted tabular-nums",
				children: index
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-2xl font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-1 text-sm text-muted",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm leading-6",
				children: text
			})
		]
	});
}
function AtlasCard({ slug, title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/atlas/$slug",
		params: { slug },
		className: "glass block rounded-3xl p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-xl font-medium",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-6 text-muted",
			children: text
		})]
	});
}
export { Home as component };

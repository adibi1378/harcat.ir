import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-CsXg2pKm.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-5 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "درباره"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 max-w-3xl text-4xl font-semibold md:text-6xl",
				children: "یک استودیو، یک لحن."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-10 md:grid-cols-[1.2fr_0.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 text-lg leading-9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "حرکت ویدیو می‌سازد، گرافیک را ثابت نگه می‌دارد، و برای هوش مصنوعی محصول تعریف می‌کند: بازی، اطلس، نرم‌افزار." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "نوشته‌های سایت از یک نفر می‌آید. سی‌ساله است، مینیمال، و گربه را بیشتر از جلسهٔ بی‌دستور دوست دارد. کاریزما دارد، به اندازهٔ لازم. چهره‌اش این‌جا نیست. اگر باید کسی را بشناسید، کار را ببینید." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base text-muted",
							children: "شوخی‌ها کوتاه‌اند و وسط کار مقدس یا تاریخی نمی‌نشینند. اطلس قرآن آیه نقل نمی‌کند. اطلس یزد جای سند را نمی‌گیرد. این مرز است، نه سلیقه."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "glass h-fit rounded-3xl p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "دفتر"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-2xl font-semibold",
							children: "harcat"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-7 text-muted",
							children: "دامنه را این‌طور خوانده‌ایم: حرکت، به‌علاوهٔ یک گربه. اگر برای مشتری مناسب نباشد، در کار او ظاهر نمی‌شود. در سایت خودمان چرا."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "mt-6 inline-flex min-h-11 items-center text-sm font-medium",
							children: "نامه به استودیو"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/cats/point.jpg",
				alt: "گربه‌ای کنار پنجرهٔ روشن، بی‌حرکت",
				className: "mt-12 max-h-[32rem] w-full rounded-3xl border border-line object-cover"
			})
		]
	});
}
export { AboutPage as component };

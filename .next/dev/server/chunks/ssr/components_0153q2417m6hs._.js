(()=>{"use strict";module.exports=["[project]/components/anim/useScrollProgress.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useScrollProgress",
    ()=>useScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useScrollProgress() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let raf = 0;
        const tick = ()=>{
            const el = ref.current;
            if (el) {
                const rect = el.getBoundingClientRect();
                const total = rect.height - window.innerHeight;
                const p = total > 0 ? -rect.top / total : 0;
                setProgress(Math.min(1, Math.max(0, p)));
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return ()=>cancelAnimationFrame(raf);
    }, []);
    return {
        ref,
        progress
    };
}
}),"[project]/components/lab/LabStory.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LabStory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$anim$2f$useScrollProgress$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/anim/useScrollProgress.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/lab/lab-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const ALL_BEATS = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BEATS"],
    [
        "Ready to build",
        "something bold?"
    ]
];
/** scene index shown for each beat */ const SCENE_OF_BEAT = [
    0,
    0,
    1,
    2,
    2,
    3,
    4,
    5,
    5,
    6,
    6,
    6,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10
];
/** extra screenshots for the s6 chapters (montreval-case) */ const S6_SHOTS = {
    7: "/images/montreval-case/home-7.webp",
    8: "/images/montreval-case/cc-morning.webp",
    9: "/images/montreval-case/cc-clubhouse.webp"
};
const BOARD_KEYS = {
    tl: "Montreval · Mark",
    tr: "01 · Construction",
    bl: "106 nodes · straight runs",
    br: "1200 × 800"
};
function useScale(w, h, pad = 1) {
    const [s, setS] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0.5);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fit = ()=>setS(Math.min(window.innerWidth * pad / w, window.innerHeight * pad / h));
        fit();
        window.addEventListener("resize", fit);
        return ()=>window.removeEventListener("resize", fit);
    }, [
        w,
        h,
        pad
    ]);
    return s;
}
function WireSheet({ scene, scale, on }) {
    const mc = scene.mc?.[0];
    const boxHasMc = scene.boxes.some((b)=>b.img && b.img === mc);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `mg-sec is-${scene.cls}${on ? " is-on" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mg-sheet",
            style: {
                height: scene.h,
                transform: `translate(-50%, -50%) scale(${scale})`
            },
            children: [
                mc && !boxHasMc && // eslint-disable-next-line @next/next/no-img-element
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "mc-shot",
                    src: mc,
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 70,
                    columnNumber: 11
                }, this),
                scene.boxes.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `mg-wbox ${b.c}`,
                        style: {
                            left: b.s.left,
                            top: b.s.top,
                            width: b.s.width,
                            height: b.s.height
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: b.l
                            }, void 0, false, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this),
                            b.img && // eslint-disable-next-line @next/next/no-img-element
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: b.img,
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 86,
                                columnNumber: 15
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/components/lab/LabStory.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/components/lab/LabStory.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/lab/LabStory.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
function HeroSheet({ scale, on }) {
    const sc = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCENES"][0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `mg-sec is-hero${on ? " is-on" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mg-sheet",
            style: {
                height: sc.h,
                transform: `translate(-50%, -50%) scale(${scale})`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "hero-photo",
                    src: "/images/montreval-case/hero-photo.webp",
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "hero-title",
                    src: "/images/montreval-case/hero-title.webp",
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "hero-nav",
                    src: "/images/montreval-case/hero-nav.webp",
                    alt: ""
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this),
                sc.boxes.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `mg-wbox ${b.c}`,
                        style: {
                            left: b.s.left,
                            top: b.s.top,
                            width: b.s.width,
                            height: b.s.height
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: b.l
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 122,
                            columnNumber: 13
                        }, this)
                    }, i, false, {
                        fileName: "[project]/components/lab/LabStory.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/components/lab/LabStory.tsx",
            lineNumber: 98,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/lab/LabStory.tsx",
        lineNumber: 97,
        columnNumber: 5
    }, this);
}
function MarkScene({ progress, on }) {
    const scale = useScale(1200, 800, 0.84);
    const mp = Math.min(1, Math.max(0, progress));
    const guideP = Math.min(1, mp / 0.3);
    const polyP = Math.min(1, Math.max(0, (mp - 0.2) / 0.55));
    const fillP = Math.min(1, Math.max(0, (mp - 0.75) / 0.2));
    // pin anchors sampled from the main outline
    const main = (__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["POLYS"][1] || __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["POLYS"][0] || "").trim().split(/\s+/);
    const anchors = [];
    for(let i = 0; i < main.length; i += 9){
        const [x, y] = main[i].split(",").map(Number);
        if (!Number.isNaN(x) && !Number.isNaN(y)) anchors.push([
            x,
            y
        ]);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `mark-scene${on ? " is-on" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mg-board",
            style: {
                transform: `scale(${scale})`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mg-board_grid",
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 148,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mg-board_k is-tl",
                    children: BOARD_KEYS.tl
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 149,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mg-board_k is-tr",
                    children: BOARD_KEYS.tr
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mg-board_k is-bl",
                    children: BOARD_KEYS.bl
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mg-board_k is-br",
                    children: BOARD_KEYS.br
                }, void 0, false, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "mark-svg",
                    viewBox: "0 0 1200 800",
                    "aria-hidden": true,
                    children: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GUIDES"].map((g, i)=>{
                            const d = g.t === "line" ? `M ${g.x1} ${g.y1} L ${g.x2} ${g.y2}` : g.t === "circle" ? undefined : g.d;
                            if (g.t === "circle") {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    className: `mg-gd${g.fine ? " is-fine" : ""}`,
                                    cx: g.cx,
                                    cy: g.cy,
                                    r: g.r,
                                    pathLength: 1,
                                    style: {
                                        strokeDashoffset: 1 - guideP
                                    }
                                }, i, false, {
                                    fileName: "[project]/components/lab/LabStory.tsx",
                                    lineNumber: 164,
                                    columnNumber: 17
                                }, this);
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: `mg-gd${g.fine ? " is-fine" : ""}`,
                                d: d,
                                pathLength: 1,
                                style: {
                                    strokeDashoffset: 1 - guideP
                                }
                            }, i, false, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 176,
                                columnNumber: 15
                            }, this);
                        }),
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["POLYS"].map((pts, i)=>{
                            const local = Math.min(1, Math.max(0, polyP * __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["POLYS"].length - i));
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                className: "mv-ol",
                                points: pts,
                                pathLength: 1,
                                style: {
                                    strokeDashoffset: 1 - local,
                                    fillOpacity: i === 1 ? fillP : 0
                                }
                            }, i, false, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 191,
                                columnNumber: 15
                            }, this);
                        })
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 154,
                    columnNumber: 9
                }, this),
                anchors.map(([x, y], i)=>{
                    const th = i / anchors.length * 0.7;
                    const shown = mp > 0.15 + th;
                    const done = mp > 0.88;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: `mg-pin${shown ? " is-shown" : ""}${done ? " is-done" : ""}`,
                        style: {
                            left: x,
                            top: y
                        },
                        children: i + 1
                    }, i, false, {
                        fileName: "[project]/components/lab/LabStory.tsx",
                        lineNumber: 210,
                        columnNumber: 13
                    }, this);
                })
            ]
        }, void 0, true, {
            fileName: "[project]/components/lab/LabStory.tsx",
            lineNumber: 147,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/lab/LabStory.tsx",
        lineNumber: 146,
        columnNumber: 5
    }, this);
}
function LabStory() {
    const { ref, progress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$anim$2f$useScrollProgress$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScrollProgress"])();
    const beatF = progress * ALL_BEATS.length;
    const beat = Math.min(ALL_BEATS.length - 1, Math.floor(beatF));
    const scene = SCENE_OF_BEAT[beat] ?? 0;
    const isLight = scene === 6;
    const markP = scene === 6 ? (beatF - 9) / 5 : 0;
    const sheetScale = useScale(1440, 931, 0.92);
    const lines = ALL_BEATS[beat] || [
        ""
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `cp11${isLight ? " is-light" : ""}`,
        ref: ref,
        style: {
            height: "calc(100svh * 30)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "st_pin",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "st_stage",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HeroSheet, {
                            scale: sheetScale,
                            on: scene === 0
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this),
                        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCENES"].slice(1).map((sc, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WireSheet, {
                                scene: sc,
                                scale: sheetScale,
                                on: scene === i + 1
                            }, sc.cls + i, false, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 245,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MarkScene, {
                            progress: markP,
                            on: scene === 6
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 252,
                            columnNumber: 11
                        }, this),
                        scene >= 7 && scene <= 9 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mg-sec is-s6 is-on s6-chapter",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mg-sheet",
                                style: {
                                    height: 749,
                                    transform: `translate(-50%, -50%) scale(${sheetScale})`
                                },
                                children: [
                                    scene === 7 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                className: "mc-shot",
                                                src: S6_SHOTS[7],
                                                alt: ""
                                            }, void 0, false, {
                                                fileName: "[project]/components/lab/LabStory.tsx",
                                                lineNumber: 266,
                                                columnNumber: 21
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$lab$2f$lab$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCENES"][6].boxes.slice(0, 8).map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `mg-wbox ${b.c}`,
                                                    style: {
                                                        left: b.s.left,
                                                        top: b.s.top,
                                                        width: b.s.width,
                                                        height: b.s.height
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: b.l
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/lab/LabStory.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 25
                                                    }, this)
                                                }, i, false, {
                                                    fileName: "[project]/components/lab/LabStory.tsx",
                                                    lineNumber: 268,
                                                    columnNumber: 23
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/lab/LabStory.tsx",
                                        lineNumber: 264,
                                        columnNumber: 19
                                    }, this),
                                    scene > 7 && // eslint-disable-next-line @next/next/no-img-element
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        className: "mc-shot",
                                        src: S6_SHOTS[scene],
                                        alt: ""
                                    }, void 0, false, {
                                        fileName: "[project]/components/lab/LabStory.tsx",
                                        lineNumber: 285,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 256,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 255,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `st_fade${isLight ? " is-light" : ""}`,
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 290,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "st_curtain",
                            style: {
                                opacity: scene === 10 ? Math.min(1, (beatF - 19.4) / 2) : 0
                            },
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 291,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 242,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "st_ui",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mono st_label",
                            children: "[ Lab — Montreval Golf ]"
                        }, void 0, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 299,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "st_beat",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "st_h",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "st_glow",
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/components/lab/LabStory.tsx",
                                        lineNumber: 302,
                                        columnNumber: 15
                                    }, this),
                                    lines.map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "st_line-mask",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "st_line",
                                                style: {
                                                    animationDelay: `${i * 0.09}s`
                                                },
                                                children: l
                                            }, void 0, false, {
                                                fileName: "[project]/components/lab/LabStory.tsx",
                                                lineNumber: 305,
                                                columnNumber: 19
                                            }, this)
                                        }, i, false, {
                                            fileName: "[project]/components/lab/LabStory.tsx",
                                            lineNumber: 304,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/lab/LabStory.tsx",
                                lineNumber: 301,
                                columnNumber: 13
                            }, this)
                        }, beat, false, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 300,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mono st_count",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: String(beat + 1).padStart(2, "0")
                                }, void 0, false, {
                                    fileName: "[project]/components/lab/LabStory.tsx",
                                    lineNumber: 313,
                                    columnNumber: 13
                                }, this),
                                " / ",
                                ALL_BEATS.length
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/lab/LabStory.tsx",
                            lineNumber: 312,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/lab/LabStory.tsx",
                    lineNumber: 298,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/lab/LabStory.tsx",
            lineNumber: 241,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/lab/LabStory.tsx",
        lineNumber: 236,
        columnNumber: 5
    }, this);
}
}),"[project]/components/lab/lab-data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


// Generated from the captured reference DOM (fetched/forensics/html/lab.html).
__turbopack_context__.s([
    "BEATS",
    ()=>BEATS,
    "GUIDES",
    ()=>GUIDES,
    "POLYS",
    ()=>POLYS,
    "SCENES",
    ()=>SCENES
]);
const BEATS = [
    [
        "Built from the",
        "same templates."
    ],
    [
        "And then there is",
        "the one that is not."
    ],
    [
        "Here is how,",
        "with one of ours."
    ],
    [
        "It starts with a",
        "course worth the trip."
    ],
    [
        "Take the shot."
    ],
    [
        "Then people",
        "look you up."
    ],
    [
        "A great club,",
        "a website that",
        "looks amateur."
    ],
    [
        "That is where",
        "we come in."
    ],
    [
        "First, we get",
        "to know you."
    ],
    [
        "Then the mark."
    ],
    [
        "An identity,",
        "not just a logo."
    ],
    [
        "Then everything",
        "it touches."
    ],
    [
        "A feed that",
        "looks like the club."
    ],
    [
        "And the deck",
        "that sells it."
    ],
    [
        "The home page,",
        "three ways."
    ],
    [
        "Your notes,",
        "on the design."
    ],
    [
        "Then every",
        "other page."
    ],
    [
        "Made to be",
        "looked at closely."
    ],
    [
        "Out of the ordinary,",
        "top to bottom."
    ],
    [
        "Every field,",
        "every size."
    ],
    [
        "Let's talk about",
        "your next project."
    ]
];
const POLYS = [
    "333.7,678.9 318.2,662.8 318.2,634.0 334.3,622.5 386.6,634.0 413.0,555.8 422.2,544.3 427.4,557.5 394.1,672.5",
    "474.0,678.9 478.0,651.8 522.9,631.7 522.3,562.7 442.9,546.0 400.4,508.7 419.4,481.6 409.6,468.4 442.9,455.2 494.1,500.6 521.1,500.6 606.8,393.7 617.7,344.8 610.2,337.3 582.7,389.7 511.4,458.6 498.1,420.1 469.4,390.8 561.4,306.3 561.4,256.8 552.2,254.5 526.9,304.6 494.7,313.2 484.3,345.4 453.9,352.3 445.2,374.1 421.7,352.3 422.2,325.3 456.7,317.8 407.9,295.9 426.3,261.4 407.3,247.6 479.2,180.4 487.8,147.6 516.5,121.7 624.0,121.1 610.2,152.2 648.8,165.4 691.9,218.3 653.9,227.5 689.0,269.5 689.0,352.3 678.7,367.2 669.5,390.2 710.3,376.4 842.5,413.2 842.0,351.1 750.5,346.0 724.1,317.8 717.8,275.2 731.6,233.8 768.9,185.0 877.6,185.5 850.0,252.2 805.2,254.0 777.0,236.7 759.2,271.2 775.8,305.1 850.0,314.9 886.8,351.1 886.8,431.6 862.1,458.6 831.0,462.7 828.2,480.5 835.6,515.6 886.2,558.7 885.6,673.7 770.7,676.6 789.1,639.8 827.6,627.1 829.3,595.5 789.1,585.1 717.2,499.5 620.0,539.1 560.8,677.1",
    "620.6,678.3 630.4,648.4 662.0,635.2 678.1,609.9 658.0,567.9 701.1,530.5 708.6,550.1 746.5,598.4 710.9,657.0 691.9,678.9",
    "452.1,448.3 453.9,420.7 465.4,416.1 463.6,446.0",
    "490.1,232.7 501.0,220.0 479.2,217.2 468.8,231.0",
    "566.0,208.0 567.1,168.3 533.8,164.8 525.7,178.6"
];
const GUIDES = [
    {
        "t": "line",
        "fine": false,
        "x1": 60.0,
        "y1": 120.0,
        "x2": 1140.0,
        "y2": 120.0
    },
    {
        "t": "line",
        "fine": false,
        "x1": 60.0,
        "y1": 680.0,
        "x2": 1140.0,
        "y2": 680.0
    },
    {
        "t": "line",
        "fine": true,
        "x1": 60.0,
        "y1": 255.1129363449692,
        "x2": 1140.0,
        "y2": 255.1129363449692
    },
    {
        "t": "line",
        "fine": true,
        "x1": 60.0,
        "y1": 464.96919917864477,
        "x2": 1140.0,
        "y2": 464.96919917864477
    },
    {
        "t": "line",
        "fine": false,
        "x1": 313.0,
        "y1": 60.0,
        "x2": 313.0,
        "y2": 740.0
    },
    {
        "t": "line",
        "fine": false,
        "x1": 887.9486652977413,
        "y1": 60.0,
        "x2": 887.9486652977413,
        "y2": 740.0
    },
    {
        "t": "line",
        "fine": true,
        "x1": 485.4845995893224,
        "y1": 60.0,
        "x2": 485.4845995893224,
        "y2": 740.0
    },
    {
        "t": "line",
        "fine": true,
        "x1": 634.9712525667351,
        "y1": 60.0,
        "x2": 634.9712525667351,
        "y2": 740.0
    },
    {
        "t": "line",
        "fine": true,
        "x1": 273.0,
        "y1": 700.0,
        "x2": 745.4845995893224,
        "y2": 80.0
    },
    {
        "t": "circle",
        "fine": false,
        "cx": 485.5,
        "cy": 255.1,
        "r": 115.0
    },
    {
        "t": "circle",
        "fine": true,
        "cx": 485.5,
        "cy": 255.1,
        "r": 71.3
    },
    {
        "t": "circle",
        "fine": false,
        "cx": 635.0,
        "cy": 465.0,
        "r": 143.7
    }
];
const SCENES = [
    {
        "cls": "is-hero",
        "h": 931.0,
        "boxes": [
            {
                "c": "is-image",
                "s": {
                    "left": 0.0,
                    "top": 0.0,
                    "width": 1440.0,
                    "height": 931.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 50.0,
                    "top": 65.0,
                    "width": 135.0,
                    "height": 15.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 50.0,
                    "top": 85.0,
                    "width": 135.0,
                    "height": 13.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-h1",
                "s": {
                    "left": 561.0,
                    "top": 149.0,
                    "width": 318.0,
                    "height": 42.0
                },
                "l": "H1",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 512.0,
                    "top": 208.0,
                    "width": 417.0,
                    "height": 19.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 678.0,
                    "top": 277.0,
                    "width": 85.0,
                    "height": 9.0
                },
                "l": "TEXT",
                "img": null
            }
        ],
        "mc": []
    },
    {
        "cls": "is-s1",
        "h": 494.0,
        "boxes": [
            {
                "c": "is-h2",
                "s": {
                    "left": 730.0,
                    "top": 83.0,
                    "width": 659.0,
                    "height": 238.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 730.0,
                    "top": 354.0,
                    "width": 313.0,
                    "height": 41.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 1076.0,
                    "top": 354.0,
                    "width": 313.0,
                    "height": 57.0
                },
                "l": "H2",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-2.webp"
        ]
    },
    {
        "cls": "is-s2",
        "h": 1197.0,
        "boxes": [
            {
                "c": "is-text",
                "s": {
                    "left": 505.0,
                    "top": 133.0,
                    "width": 431.0,
                    "height": 31.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 581.0,
                    "top": 198.0,
                    "width": 278.0,
                    "height": 41.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 87.0,
                    "top": 323.0,
                    "width": 299.0,
                    "height": 69.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1066.0,
                    "top": 323.0,
                    "width": 279.0,
                    "height": 30.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-block",
                "s": {
                    "left": 87.0,
                    "top": 415.0,
                    "width": 1262.0,
                    "height": 364.0
                },
                "l": "BLOCK",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 98.0,
                    "top": 462.0,
                    "width": 300.0,
                    "height": 71.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1077.0,
                    "top": 462.0,
                    "width": 279.0,
                    "height": 32.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-block",
                "s": {
                    "left": 98.0,
                    "top": 554.0,
                    "width": 1265.0,
                    "height": 374.0
                },
                "l": "BLOCK",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 92.0,
                    "top": 596.0,
                    "width": 223.0,
                    "height": 63.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1070.0,
                    "top": 596.0,
                    "width": 278.0,
                    "height": 25.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-block",
                "s": {
                    "left": 92.0,
                    "top": 688.0,
                    "width": 1257.0,
                    "height": 342.0
                },
                "l": "BLOCK",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-3.webp"
        ]
    },
    {
        "cls": "is-s3",
        "h": 931.0,
        "boxes": [
            {
                "c": "is-image",
                "s": {
                    "left": 40.0,
                    "top": 40.0,
                    "width": 1360.0,
                    "height": 851.0
                },
                "l": "IMAGE",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-4.webp"
        ]
    },
    {
        "cls": "is-s4",
        "h": 883.0,
        "boxes": [
            {
                "c": "is-h2",
                "s": {
                    "left": 326.0,
                    "top": 290.0,
                    "width": 789.0,
                    "height": 238.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 653.0,
                    "top": 628.0,
                    "width": 133.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 302.0,
                    "top": 672.0,
                    "width": 160.0,
                    "height": 91.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 579.0,
                    "top": 671.0,
                    "width": 79.0,
                    "height": 93.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 734.0,
                    "top": 644.0,
                    "width": 202.0,
                    "height": 202.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 992.0,
                    "top": 666.0,
                    "width": 144.0,
                    "height": 102.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 200.0,
                    "top": 336.0,
                    "width": 136.0,
                    "height": 115.0
                },
                "l": "IMAGE",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 41.0,
                    "top": 20.0,
                    "width": 73.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 226.0,
                    "top": 20.0,
                    "width": 88.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 426.0,
                    "top": 20.0,
                    "width": 73.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 610.0,
                    "top": 20.0,
                    "width": 88.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 810.0,
                    "top": 20.0,
                    "width": 73.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 995.0,
                    "top": 20.0,
                    "width": 88.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1195.0,
                    "top": 20.0,
                    "width": 73.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1380.0,
                    "top": 20.0,
                    "width": 60.0,
                    "height": 14.0
                },
                "l": "TEXT",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-5.webp"
        ]
    },
    {
        "cls": "is-s5",
        "h": 931.0,
        "boxes": [
            {
                "c": "is-h2",
                "s": {
                    "left": 257.0,
                    "top": 221.0,
                    "width": 355.0,
                    "height": 108.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-h2",
                "s": {
                    "left": 257.0,
                    "top": 363.0,
                    "width": 377.0,
                    "height": 41.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 257.0,
                    "top": 728.0,
                    "width": 182.0,
                    "height": 9.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 461.0,
                    "top": 728.0,
                    "width": 199.0,
                    "height": 9.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-block",
                "s": {
                    "left": 720.0,
                    "top": 171.0,
                    "width": 514.0,
                    "height": 617.0
                },
                "l": "BLOCK",
                "img": null
            },
            {
                "c": "is-image",
                "s": {
                    "left": 1197.0,
                    "top": 116.0,
                    "width": 117.0,
                    "height": 94.0
                },
                "l": "IMAGE",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-6.webp"
        ]
    },
    {
        "cls": "is-s6",
        "h": 749.0,
        "boxes": [
            {
                "c": "is-h2",
                "s": {
                    "left": 50.0,
                    "top": 100.0,
                    "width": 390.0,
                    "height": 103.0
                },
                "l": "H2",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 715.0,
                    "top": 100.0,
                    "width": 169.0,
                    "height": 16.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 715.0,
                    "top": 129.0,
                    "width": 110.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 715.0,
                    "top": 158.0,
                    "width": 76.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 715.0,
                    "top": 186.0,
                    "width": 72.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 715.0,
                    "top": 214.0,
                    "width": 84.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 884.0,
                    "top": 100.0,
                    "width": 169.0,
                    "height": 16.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 884.0,
                    "top": 129.0,
                    "width": 106.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 884.0,
                    "top": 158.0,
                    "width": 65.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 884.0,
                    "top": 186.0,
                    "width": 116.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1052.0,
                    "top": 100.0,
                    "width": 42.0,
                    "height": 16.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1221.0,
                    "top": 100.0,
                    "width": 48.0,
                    "height": 16.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1221.0,
                    "top": 129.0,
                    "width": 40.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1221.0,
                    "top": 157.0,
                    "width": 88.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1221.0,
                    "top": 184.0,
                    "width": 114.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-text",
                "s": {
                    "left": 1221.0,
                    "top": 212.0,
                    "width": 83.0,
                    "height": 18.0
                },
                "l": "TEXT",
                "img": null
            },
            {
                "c": "is-block",
                "s": {
                    "left": 0.0,
                    "top": 374.0,
                    "width": 1440.0,
                    "height": 375.0
                },
                "l": "BLOCK",
                "img": null
            }
        ],
        "mc": [
            "/images/montreval-case/home-7.webp"
        ]
    }
];
})];})()

//# sourceMappingURL=components_0153q2417m6hs._.js.map
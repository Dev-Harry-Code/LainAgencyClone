(()=>{"use strict";module.exports=["[project]/components/works/SphereView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SphereView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function SphereView({ cards, onClose }) {
    const ringRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const angleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const velRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0.12);
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        active: false,
        lastX: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let raf = 0;
        const tick = ()=>{
            const ring = ringRef.current;
            if (ring) {
                if (!dragRef.current.active) {
                    velRef.current += (0.12 - velRef.current) * 0.02;
                }
                angleRef.current += velRef.current;
                ring.style.transform = `translateZ(-34vw) rotateY(${angleRef.current}deg)`;
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        const down = (e)=>{
            dragRef.current = {
                active: true,
                lastX: e.clientX
            };
        };
        const move = (e)=>{
            if (!dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.lastX;
            dragRef.current.lastX = e.clientX;
            angleRef.current += dx * 0.25;
            velRef.current = dx * 0.25;
        };
        const up = ()=>{
            dragRef.current.active = false;
        };
        window.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        return ()=>{
            cancelAnimationFrame(raf);
            window.removeEventListener("pointerdown", down);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
        };
    }, []);
    const n = cards.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "wk_sphere",
        "aria-label": "360 degree project view",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wk_sphere-stage",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wk_sphere-ring",
                    ref: ringRef,
                    children: cards.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            className: "wk_sphere-card",
                            href: `/works/${c[0]}`,
                            style: {
                                transform: `rotateY(${360 / n * i}deg) translateZ(34vw)`
                            },
                            children: [
                                c[6] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                    src: c[5],
                                    autoPlay: true,
                                    muted: true,
                                    loop: true,
                                    playsInline: true
                                }, void 0, false, {
                                    fileName: "[project]/components/works/SphereView.tsx",
                                    lineNumber: 76,
                                    columnNumber: 17
                                }, this) : // eslint-disable-next-line @next/next/no-img-element
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: c[5],
                                    alt: c[1]
                                }, void 0, false, {
                                    fileName: "[project]/components/works/SphereView.tsx",
                                    lineNumber: 79,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mono wk_sphere-name",
                                    children: c[1]
                                }, void 0, false, {
                                    fileName: "[project]/components/works/SphereView.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, c[0], true, {
                            fileName: "[project]/components/works/SphereView.tsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/works/SphereView.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/works/SphereView.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mono wk_sphere-hint",
                children: "Drag to spin — click a card to open"
            }, void 0, false, {
                fileName: "[project]/components/works/SphereView.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "wk_sphere-close mono",
                onClick: onClose,
                children: "[ Back to grid ]"
            }, void 0, false, {
                fileName: "[project]/components/works/SphereView.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/works/SphereView.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
}),"[project]/components/works/WorksIndex.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>WorksIndex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$works$2f$SphereView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/works/SphereView.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
const CARDS = [
    [
        "rus",
        "Rus",
        "Website",
        "Fashion",
        "E-commerce website and Instagram post for a luxury fashion label.",
        "/images/works/rus-p-800.webp",
        false
    ],
    [
        "arcmail",
        "Arcmail",
        "Website",
        "Email marketing",
        "Dark website for an email marketing platform that works from the CRM.",
        "/images/works/arcmail-p-800.webp",
        false
    ],
    [
        "monolith",
        "Monolith",
        "Branding",
        "Music",
        "Brutalist identity, gig posters, social media and website for a music label.",
        "/images/works/monolith-p-800.webp",
        false
    ],
    [
        "urbanova",
        "Urbanova",
        "Branding",
        "Real estate",
        "Brand identity, website, brochure and social media for a real estate agency.",
        "/images/works/urbanova-p-800.webp",
        false
    ],
    [
        "auralee",
        "Auralee",
        "Website",
        "Fashion",
        "Website for a Tokyo clothing label, with campaign pages and a responsive layout.",
        "/images/works/auralee-p-800.webp",
        false
    ],
    [
        "stonehaven",
        "StoneHaven",
        "Website",
        "Finance",
        "Website for a wealth manager, lit by teal glass and a classic serif.",
        "/images/works/stonehaven-p-800.webp",
        false
    ],
    [
        "lima-ai",
        "Lima AI",
        "Website",
        "AI",
        "Marketing website and visual system for an AI productivity workspace.",
        "/images/works/lima-ai-p-800.webp",
        false
    ],
    [
        "weyve",
        "Weyve",
        "Branding",
        "Wealth",
        "Brand identity, presentation deck and social media for a wealth platform that moves with you.",
        "/images/works/weyve-p-800.webp",
        false
    ],
    [
        "outverge",
        "Outverge",
        "Branding",
        "Sportswear",
        "Forest-green identity and Instagram feed for an outdoor sportswear brand.",
        "/images/works/outverge-p-800.webp",
        false
    ],
    [
        "axiss",
        "AXISS",
        "Branding",
        "Architecture",
        "Brand identity, presentation deck and social media for an architecture studio, drawn like a set of plans.",
        "/images/works/axiss-p-800.webp",
        false
    ],
    [
        "fleetly",
        "Fleetly",
        "App design",
        "Car rental",
        "Management dashboard for a car rental fleet, with an Instagram carousel.",
        "/images/works/fleetly-p-800.webp",
        false
    ],
    [
        "omni-agent",
        "Omni Agent",
        "Website",
        "AI",
        "Website and dashboard for an AI copilot that works the way you ask: in a sentence.",
        "/images/works/omni-agent-p-800.webp",
        false
    ],
    [
        "nexwell",
        "Nexwell",
        "Website",
        "Wellness",
        "Website and Instagram post for a daily supplement brand.",
        "/images/works/nexwell-p-800.webp",
        false
    ],
    [
        "seon-clinic",
        "Seon Clinic",
        "Website",
        "Skin clinic",
        "Three-page website for a skin clinic: warm photographs, plain headlines and a plan drawn as a circle.",
        "/images/works/seon-clinic-p-800.webp",
        false
    ],
    [
        "morgana",
        "Morgana",
        "Branding",
        "Crypto",
        "Brand identity, website, pitch deck and social media for a crypto trading platform.",
        "/images/works/morgana-p-800.webp",
        false
    ],
    [
        "ovia",
        "OVIA",
        "Website",
        "Wellness",
        "Website for a yoga and pilates studio: warm light, a flared serif and one olive green.",
        "/media/ovia-home.mp4",
        true
    ],
    [
        "verden",
        "Verden",
        "Website",
        "Energy",
        "Website, brand system and Instagram post for a renewable energy company.",
        "/images/works/verden-p-800.webp",
        false
    ],
    [
        "james-holt",
        "James Holt",
        "Website",
        "Portfolio",
        "Portfolio website and book page for an art director, with an Instagram carousel.",
        "/images/works/james-holt-p-800.webp",
        false
    ],
    [
        "montreval",
        "Montreval",
        "Branding",
        "Golf club",
        "Brand identity, prospectus, social media and website for a heritage country club.",
        "/images/works/montreval-v2-p-800.webp",
        false
    ],
    [
        "kiosk",
        "KIOSK",
        "Website",
        "Beverage",
        "Four-page website for a fruit soda in four flavours, loud pink, lime and yellow.",
        "/media/kiosk-home.mp4",
        true
    ],
    [
        "aurel-vance",
        "Aurel Vance",
        "Website",
        "Photography",
        "Portfolio website for a photographer, laid out like a printed contact sheet.",
        "/images/works/aurel-vance-p-800.webp",
        false
    ],
    [
        "creagen-hayes",
        "Creagen Hayes",
        "Branding",
        "Portfolio",
        "Personal brand and portfolio website for a creative director.",
        "/images/works/creagen-hayes-p-800.webp",
        false
    ],
    [
        "ordin",
        "Ordin",
        "Branding",
        "AI",
        "Logo, identity, deck and social feed for a government AI analytics company.",
        "/media/27776031_Ordin.mp4",
        true
    ],
    [
        "floware",
        "Floware",
        "App design",
        "Warehouse",
        "Dashboard and landing page for a robotic warehouse.",
        "/images/works/floware-p-800.webp",
        false
    ],
    [
        "lago",
        "Lago",
        "Website",
        "Interior",
        "Website for a modern interior and furniture studio, with an Instagram carousel.",
        "/media/27691125_LAGO.mp4",
        true
    ],
    [
        "aerium",
        "Aerium",
        "App design",
        "Smart home",
        "Website and mobile app for a smart home climate system, in dark glass.",
        "/images/works/aerium-p-800.webp",
        false
    ],
    [
        "mavelle",
        "Mavelle",
        "Branding",
        "Fragrance",
        "Visual identity and campaign for a perfume house and its first scent.",
        "/media/mavelle-slide-01.mp4",
        true
    ],
    [
        "elios",
        "Elios",
        "Website",
        "Logistics",
        "Website and visual system for a freight and shipping company, built from the container yard up.",
        "/media/27602125_Elios.mp4",
        true
    ],
    [
        "loire",
        "Loire",
        "Website",
        "Tennis",
        "Three-page website for a private tennis coaching studio: court green, motion-blurred photography, one thin headline.",
        "/images/works/loire-p-800.webp",
        false
    ],
    [
        "gravixpoint",
        "GravixPoint",
        "Website",
        "Construction",
        "Website and Instagram post for an industrial construction company, drawn like a plan.",
        "/images/works/gravixpoint-p-800.webp",
        false
    ],
    [
        "syntra",
        "Syntra",
        "Website",
        "AI",
        "Website, brand identity, pitch deck and social media for an AI agent platform.",
        "/images/works/syntra-p-800.webp",
        false
    ]
];
const FILTERS = [
    "Website",
    "Branding",
    "App design",
    "Social media",
    "Graphic design"
];
function Card({ row, muted }) {
    const [slug, name, cat, ind, desc, media, video] = row;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        className: `wk_card${muted ? " is-muted" : ""}`,
        href: `/works/${slug}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wk_media",
                children: [
                    video ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        className: "wk_img",
                        src: media,
                        autoPlay: true,
                        muted: true,
                        loop: true,
                        playsInline: true
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this) : // eslint-disable-next-line @next/next/no-img-element
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "wk_img",
                        src: media,
                        alt: name,
                        loading: "lazy"
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "concept_frame wk_frame",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wk_view",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mono",
                            children: "See Detail"
                        }, void 0, false, {
                            fileName: "[project]/components/works/WorksIndex.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/works/WorksIndex.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wk_meta",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "wk_name",
                        children: name
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wk_tags",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tag",
                                children: cat
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tag",
                                children: ind
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mono wk_desc",
                        children: desc
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/works/WorksIndex.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/works/WorksIndex.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
function WorksIndex() {
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("grid");
    const match = (r)=>{
        const byCat = !filter || r[2] === filter;
        const byQ = !query || (r[1] + " " + r[3] + " " + r[4]).toLowerCase().includes(query.toLowerCase());
        return byCat && byQ;
    };
    const visible = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>CARDS.filter(match), [
        filter,
        query
    ]);
    const colA = visible.filter((_, i)=>i % 2 === 0);
    const colB = visible.filter((_, i)=>i % 2 === 1);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `wk is-w${view === "sphere" ? " is-sphere" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wk_content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wk_head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "label-mono wk_label",
                                children: "[ Works ]"
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "wk_title",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "wk_line-mask",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "wk_line",
                                            children: "Selected"
                                        }, void 0, false, {
                                            fileName: "[project]/components/works/WorksIndex.tsx",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "wk_line-mask",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "wk_line",
                                            children: "works."
                                        }, void 0, false, {
                                            fileName: "[project]/components/works/WorksIndex.tsx",
                                            lineNumber: 100,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wk_side",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mono-caps wk_sub",
                                    children: "Websites, brand identities, apps, social media and graphic design, each one built to set its owner apart."
                                }, void 0, false, {
                                    fileName: "[project]/components/works/WorksIndex.tsx",
                                    lineNumber: 104,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wk_filters",
                                children: [
                                    FILTERS.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: `wk_filter mono${filter === f ? " is-on" : ""}`,
                                            onClick: ()=>setFilter(filter === f ? null : f),
                                            children: f
                                        }, f, false, {
                                            fileName: "[project]/components/works/WorksIndex.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "wk_search-in mono",
                                        type: "search",
                                        placeholder: "Search works",
                                        value: query,
                                        onChange: (e)=>setQuery(e.target.value),
                                        "aria-label": "Search works"
                                    }, void 0, false, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "wk_views",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `wk_view-b${view === "grid" ? " is-on" : ""}`,
                                                onClick: ()=>setView("grid"),
                                                children: "Grid"
                                            }, void 0, false, {
                                                fileName: "[project]/components/works/WorksIndex.tsx",
                                                lineNumber: 129,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `wk_view-b${view === "sphere" ? " is-on" : ""}`,
                                                onClick: ()=>setView("sphere"),
                                                children: "360°"
                                            }, void 0, false, {
                                                fileName: "[project]/components/works/WorksIndex.tsx",
                                                lineNumber: 136,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 128,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "seo-text",
                        children: "Selected works by LAIN. Websites, brand identities, apps, social media and graphic design, each one built to set its owner apart. Filter by Website, Branding, App design, Social media or Graphic design."
                    }, void 0, false, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wk_grid",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wk_col",
                                children: colA.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
                                        row: r,
                                        muted: false
                                    }, r[0], false, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 156,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wk_col is-right",
                                children: colB.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {
                                        row: r,
                                        muted: false
                                    }, r[0], false, {
                                        fileName: "[project]/components/works/WorksIndex.tsx",
                                        lineNumber: 161,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `wk_empty mono${visible.length === 0 ? " is-on" : ""}`,
                                children: "No projects match this filter — try another one."
                            }, void 0, false, {
                                fileName: "[project]/components/works/WorksIndex.tsx",
                                lineNumber: 164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 153,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mono wk_read",
                        children: [
                            String(visible.length).padStart(2, "0"),
                            " PROJECTS · EST. 2021"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/works/WorksIndex.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/works/WorksIndex.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            view === "sphere" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$works$2f$SphereView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                cards: CARDS,
                onClose: ()=>setView("grid")
            }, void 0, false, {
                fileName: "[project]/components/works/WorksIndex.tsx",
                lineNumber: 175,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/works/WorksIndex.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=components_works_1kk0tiu04_r91._.js.map
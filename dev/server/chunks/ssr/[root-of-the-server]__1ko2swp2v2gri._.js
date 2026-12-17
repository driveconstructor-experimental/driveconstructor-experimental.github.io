module.exports=["[project]/content/docs/textbook/components/altitude-derating.mdx.js?macro_id=src%2Fapp%2Fdocs%2Fsource%2Ets%23docs [app-rsc] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_markdown",
    ()=>_markdown,
    "default",
    ()=>MDXContent,
    "frontmatter",
    ()=>frontmatter,
    "structuredData",
    ()=>structuredData,
    "toc",
    ()=>toc
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/fumadocs-core/dist/server.js [app-rsc] (ecmascript)");
;
let frontmatter = {
    "title": "Altitude and derating"
};
;
function _markdown(props) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asMarkdown"])()) return null;
    return "When equipment is expected to work at high altitudes de-rating factors should be\napplied when choosing rating of the components. At high altitudes, where there\nis a reduced atmospheric pressure, the cooling of electrical equipment is\ndegraded due to reduced ability of the air to remove the heat from the cooling\nsurfaces of the machine or transformer or heat-sink of the converter. Different\nequipment providers give slightly different derating factors. One possible\ncollection of factors is presented in tables 1 and 2. In _DriveConstructor_\nderating is done automatically when the user sets the right altitude for the\ncomponents.\n\n### Power derating [#power-derating]\n\nThe coefficient of power derating with altitude $$k_h$$ is defined as\npermissible power output in % of rated power.\n\n_Table 1. Power derating $$k_h$$ as function of altitude._\n\n| Altitude | Electric machine & Transformer | Frequency converter | Cable |\n| -------- | ------------------------------ | ------------------- | ----- |\n| 1000 m   | 100%                           | 100%                | 100%  |\n| 2000 m   | 92%                            | 90%                 | 99%   |\n| 3000 m   | 84%                            | 85%                 | 96%   |\n| 4000 m   | 76%                            | 81%                 | 90%   |\n\nWhen the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the respective tables should be multiplied together.\nWhen a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products $$k_h*k_a$$ and $$k_h*k_w$$ should be\ntaken as the overall overload.\n\nTemperature of the coolant may help to solve the high-altitude problem for\nliquid-cooled equipment - it is possible to compensate high altitude with lower\ntemperature of the coolant.\n\n### Voltage derating [#voltage-derating]\n\nThe coefficient of voltage derating with altitude $$k_v$$ is defined as\npermissible voltage in % of rated voltage.\n\n_Table 2. Voltage derating $$k_v$$ as function of altitude._\n\n| Altitude | Electric machine & Transformer | Frequency converter |\n| -------- | ------------------------------ | ------------------- |\n| 1000 m   | 100%                           | 100%                |\n| 2000 m   | 90%                            | 100%                |\n| 3000 m   | 80%                            | 88%                 |\n| 4000 m   | 72%                            | 76%                 |\n\nAs the cable between the machine and the converter can be long (in special cases\nup to several km) the altitude can be quite different for the machine and the\nconverter.\n";
}
const structuredData = (props)=>[
        {
            content: "When equipment is expected to work at high altitudes de-rating factors should be\napplied when choosing rating of the components. At high altitudes, where there\nis a reduced atmospheric pressure, the cooling of electrical equipment is\ndegraded due to reduced ability of the air to remove the heat from the cooling\nsurfaces of the machine or transformer or heat-sink of the converter. Different\nequipment providers give slightly different derating factors. One possible\ncollection of factors is presented in tables 1 and 2. In _DriveConstructor_\nderating is done automatically when the user sets the right altitude for the\ncomponents."
        },
        {
            content: "Power derating",
            id: "power-derating"
        },
        {
            content: "The coefficient of power derating with altitude $$k_h$$ is defined as\npermissible power output in % of rated power."
        },
        {
            content: "_Table 1. Power derating $$k_h$$ as function of altitude._"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter | Cable |\n| -------- | ------------------------------ | ------------------- | ----- |\n| 1000 m   | 100%                           | 100%                | 100%  |",
            table: "table-0"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter | Cable |\n| -------- | ------------------------------ | ------------------- | ----- |\n| 2000 m   | 92%                            | 90%                 | 99%   |",
            table: "table-0"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter | Cable |\n| -------- | ------------------------------ | ------------------- | ----- |\n| 3000 m   | 84%                            | 85%                 | 96%   |",
            table: "table-0"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter | Cable |\n| -------- | ------------------------------ | ------------------- | ----- |\n| 4000 m   | 76%                            | 81%                 | 90%   |",
            table: "table-0"
        },
        {
            content: "When the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the respective tables should be multiplied together.\nWhen a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products $$k_h*k_a$$ and $$k_h*k_w$$ should be\ntaken as the overall overload."
        },
        {
            content: "Temperature of the coolant may help to solve the high-altitude problem for\nliquid-cooled equipment - it is possible to compensate high altitude with lower\ntemperature of the coolant."
        },
        {
            content: "Voltage derating",
            id: "voltage-derating"
        },
        {
            content: "The coefficient of voltage derating with altitude $$k_v$$ is defined as\npermissible voltage in % of rated voltage."
        },
        {
            content: "_Table 2. Voltage derating $$k_v$$ as function of altitude._"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter |\n| -------- | ------------------------------ | ------------------- |\n| 1000 m   | 100%                           | 100%                |",
            table: "table-1"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter |\n| -------- | ------------------------------ | ------------------- |\n| 2000 m   | 90%                            | 100%                |",
            table: "table-1"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter |\n| -------- | ------------------------------ | ------------------- |\n| 3000 m   | 80%                            | 88%                 |",
            table: "table-1"
        },
        {
            content: "| Altitude | Electric machine & Transformer | Frequency converter |\n| -------- | ------------------------------ | ------------------- |\n| 4000 m   | 72%                            | 76%                 |",
            table: "table-1"
        },
        {
            content: "As the cable between the machine and the converter can be long (in special cases\nup to several km) the altitude can be quite different for the machine and the\nconverter."
        }
    ];
const toc = (props)=>[
        {
            depth: 3,
            url: "#power-derating",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "Power derating"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 3,
            url: "#voltage-derating",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "Voltage derating"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        }
    ];
function _createMdxContent(props) {
    const _components = {
        annotation: "annotation",
        em: "em",
        h3: "h3",
        math: "math",
        mi: "mi",
        mo: "mo",
        mrow: "mrow",
        msub: "msub",
        p: "p",
        semantics: "semantics",
        span: "span",
        table: "table",
        tbody: "tbody",
        td: "td",
        th: "th",
        thead: "thead",
        tr: "tr",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "When equipment is expected to work at high altitudes de-rating factors should be\napplied when choosing rating of the components. At high altitudes, where there\nis a reduced atmospheric pressure, the cooling of electrical equipment is\ndegraded due to reduced ability of the air to remove the heat from the cooling\nsurfaces of the machine or transformer or heat-sink of the converter. Different\nequipment providers give slightly different derating factors. One possible\ncollection of factors is presented in tables 1 and 2. In ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "DriveConstructor"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                        lineNumber: 11,
                        columnNumber: 58
                    }, this),
                    "\nderating is done automatically when the user sets the right altitude for the\ncomponents."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h3, {
                id: "power-derating",
                children: "Power derating"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "The coefficient of power derating with altitude ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                        className: "katex",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-mathml",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                    xmlns: "http://www.w3.org/1998/Math/MathML",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                    children: [
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "k"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "h"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-html",
                                "aria-hidden": "true",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "base",
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "strut",
                                            style: {
                                                height: "0.8444em",
                                                verticalAlign: "-0.15em"
                                            }
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "mord mathnormal",
                                                    style: {
                                                        marginRight: "0.0315em"
                                                    },
                                                    children: "k"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this),
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "msupsub",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "vlist-t vlist-t2",
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: [
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.3361em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            style: {
                                                                                top: "-2.55em",
                                                                                marginLeft: "-0.0315em",
                                                                                marginRight: "0.05em"
                                                                            },
                                                                            children: [
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "pstrut",
                                                                                    style: {
                                                                                        height: "2.7em"
                                                                                    }
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        children: "h"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                    }, this),
                    " is defined as\npermissible power output in % of rated power."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 17,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                    children: [
                        "Table 1. Power derating ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                            className: "katex",
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "katex-mathml",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                        xmlns: "http://www.w3.org/1998/Math/MathML",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this),
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                    encoding: "application/x-tex",
                                                    children: "k_h"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "katex-html",
                                    "aria-hidden": "true",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.3361em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                        }, this),
                        " as function of altitude."
                    ]
                }, undefined, true, {
                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                    lineNumber: 20,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Altitude"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 22,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Electric machine & Transformer"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 22,
                                    columnNumber: 12
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Frequency converter"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 22,
                                    columnNumber: 45
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cable"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 22,
                                    columnNumber: 67
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                            lineNumber: 22,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                        lineNumber: 22,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "1000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 24,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 24,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 24,
                                        columnNumber: 45
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 24,
                                        columnNumber: 67
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 24,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "2000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 25,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 25,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "90%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 25,
                                        columnNumber: 45
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "99%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 25,
                                        columnNumber: 67
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 25,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "3000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 26,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "84%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 26,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "85%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 26,
                                        columnNumber: 45
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "96%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 26,
                                        columnNumber: 67
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 26,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "4000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 27,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "76%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 27,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "81%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 27,
                                        columnNumber: 45
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "90%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 27,
                                        columnNumber: 67
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 27,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                        lineNumber: 24,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 22,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "When the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the respective tables should be multiplied together.\nWhen a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                        className: "katex",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-mathml",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                    xmlns: "http://www.w3.org/1998/Math/MathML",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                        children: "∗"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "a"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h*k_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-html",
                                "aria-hidden": "true",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.3361em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mbin",
                                                children: "∗"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.1514em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "a"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                    }, this),
                    " and ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                        className: "katex",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-mathml",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                    xmlns: "http://www.w3.org/1998/Math/MathML",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                        children: "∗"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "w"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h*k_w"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-html",
                                "aria-hidden": "true",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.3361em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mbin",
                                                children: "∗"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.1514em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            style: {
                                                                                                marginRight: "0.0269em"
                                                                                            },
                                                                                            children: "w"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                    }, this),
                    " should be\ntaken as the overall overload."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 29,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Temperature of the coolant may help to solve the high-altitude problem for\nliquid-cooled equipment - it is possible to compensate high altitude with lower\ntemperature of the coolant."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h3, {
                id: "voltage-derating",
                children: "Voltage derating"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 41,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "The coefficient of voltage derating with altitude ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                        className: "katex",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-mathml",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                    xmlns: "http://www.w3.org/1998/Math/MathML",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                    children: [
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "k"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "v"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_v"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                className: "katex-html",
                                "aria-hidden": "true",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "base",
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "strut",
                                            style: {
                                                height: "0.8444em",
                                                verticalAlign: "-0.15em"
                                            }
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "mord mathnormal",
                                                    style: {
                                                        marginRight: "0.0315em"
                                                    },
                                                    children: "k"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this),
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "msupsub",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "vlist-t vlist-t2",
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: [
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.1514em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            style: {
                                                                                top: "-2.55em",
                                                                                marginLeft: "-0.0315em",
                                                                                marginRight: "0.05em"
                                                                            },
                                                                            children: [
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "pstrut",
                                                                                    style: {
                                                                                        height: "2.7em"
                                                                                    }
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        style: {
                                                                                            marginRight: "0.0359em"
                                                                                        },
                                                                                        children: "v"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                    }, this),
                    " is defined as\npermissible voltage in % of rated voltage."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 43,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                    children: [
                        "Table 2. Voltage derating ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                            className: "katex",
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "katex-mathml",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.math, {
                                        xmlns: "http://www.w3.org/1998/Math/MathML",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.semantics, {
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "v"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this),
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                    encoding: "application/x-tex",
                                                    children: "k_v"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                    className: "katex-html",
                                    "aria-hidden": "true",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                        className: "base",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "strut",
                                                style: {
                                                    height: "0.8444em",
                                                    verticalAlign: "-0.15em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mord",
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "mord mathnormal",
                                                        style: {
                                                            marginRight: "0.0315em"
                                                        },
                                                        children: "k"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "msupsub",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-t vlist-t2",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.1514em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                style: {
                                                                                    top: "-2.55em",
                                                                                    marginLeft: "-0.0315em",
                                                                                    marginRight: "0.05em"
                                                                                },
                                                                                children: [
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "pstrut",
                                                                                        style: {
                                                                                            height: "2.7em"
                                                                                        }
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            style: {
                                                                                                marginRight: "0.0359em"
                                                                                            },
                                                                                            children: "v"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
                        }, this),
                        " as function of altitude."
                    ]
                }, undefined, true, {
                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                    lineNumber: 46,
                    columnNumber: 1
                }, this)
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 46,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Altitude"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 48,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Electric machine & Transformer"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 48,
                                    columnNumber: 12
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Frequency converter"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                    lineNumber: 48,
                                    columnNumber: 45
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                            lineNumber: 48,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "1000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 50,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 50,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 50,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 50,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "2000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 51,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "90%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 51,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 51,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 51,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "3000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 52,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "80%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 52,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "88%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 52,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 52,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "4000 m"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 53,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "72%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 53,
                                        columnNumber: 12
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "76%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                        lineNumber: 53,
                                        columnNumber: 45
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                                lineNumber: 53,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                        lineNumber: 50,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "As the cable between the machine and the converter can be long (in special cases\nup to several km) the altitude can be quite different for the machine and the\nconverter."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
                lineNumber: 55,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx",
        lineNumber: 1,
        columnNumber: 1
    }, this);
}
function MDXContent(props = {}) {
    const { wrapper: MDXLayout } = props.components || {};
    return MDXLayout ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(MDXLayout, {
        ...props,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_createMdxContent, {
            ...props
        }, undefined, false, {
            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
        }, this)
    }, undefined, false, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/altitude-derating.mdx"
    }, this) : _createMdxContent(props);
}
}),"[externals]/node:async_hooks [external] (node:async_hooks, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1ko2swp2v2gri._.js.map
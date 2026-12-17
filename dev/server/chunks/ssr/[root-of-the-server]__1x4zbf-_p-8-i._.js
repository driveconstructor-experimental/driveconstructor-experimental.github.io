module.exports=["[project]/content/docs/textbook/components/ambient-coolant.mdx.js?macro_id=src%2Fapp%2Fdocs%2Fsource%2Ets%23docs [app-rsc] (ecmascript)",((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/content/docs/textbook/components/images/container.png.mjs { IMAGE => "[project]/content/docs/textbook/components/images/container.png (static in ecmascript, tag client)" } [app-rsc] (structured image object with data url, ecmascript)');
;
let frontmatter = {
    "title": "Ambient and coolant temperatures"
};
;
function _markdown(props) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asMarkdown"])()) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            "When the component is expected to work at high ambient temperatures de-rating\nfactors should be applied when choosing rating of the machine. Different\nequipment providers give slightly different derating factors. Some variants are\npresented in the tables 1 and 2. In _DriveConstructor_ derating is done\nautomatically when the user sets the ambient- or the coolant temperature for the\ncomponents.\n\n#### Ambient temperature [#ambient-temperature]\n\nAs the cable between the machine and the converter can be long (in special cases\nup to several km!) the environment can be quite different for the machine and\nthe converter, as well as for other components of the system. The machine for\nexample can be at the open air while the converter in a dry electric room with\nair conditioning or a container (Fig.1).\n\n![doc-container](<",
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
            ">) _Fig.1. Container example._\n\nThe coefficient of power derating with ambient temperature $$k_a$$ is defined as\npermissible output in % of rated output as function of ambient temperature\n$$T_a$$.\n\n_Table 1. Air-cooled components. Power derating $$k_a$$ as function of ambient\ntemperature_.\n\n| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 30               | 108%                           | 102%                |\n| 35               | 104%                           | 100%                |\n| 40               | 100%                           | 98%                 |\n| 45               | 96%                            | 92%                 |\n| 50               | 92%                            | 84%                 |\n\nWhen the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the table should be multiplied together.\n\n#### Coolant temperature [#coolant-temperature]\n\nTemperature of the cooling water at the input of the component cooling circuit.\nIn _DriveConstructor_ it can be varied in the range 20...50 $$^\\circ C$$ for EM,\nFC and transformers. The coefficient of power derating with coolant temperature\n$$k_w$$ is defined as permissible output in % of rated output as function of\ncoolant temperature $$T_w$$.\n\n_Table 2. Water-cooled components. Power derating $$k_w$$ as function of coolant\ntemperature_.\n\n| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 20               | 110%             | 105%                | 105%        |\n| 30               | 108%             | 104%                | 104%        |\n| 35               | 104%             | 100%                | 100%        |\n| 40               | 100%             | 92%                 | 100%        |\n| 45               | 96%              | 84%                 | 96%         |\n| 50               | 92%              | 76%                 | 92%         |\n\nWhen a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products $$k_h*k_a$$ and $$k_h*k_w$$ should be\ntaken as the overall overload. For example if $$k_h$$=90% and $$k_a$$=80%, the\nproduct $$k_h*k_a$$ is 0.9\\*0.8=0.72 or 72%.\n\nTemperature of the coolant may help to solve the high-altitude problem. It is\npossible to compensate high altitude with lower temperature of the coolant.\n\nThere is also PWM frequency derating, though this functionality is not included\nin _DriveConstructor_.\n"
        ]
    }, undefined, true, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
    }, this);
}
const structuredData = (props)=>[
        {
            content: "When the component is expected to work at high ambient temperatures de-rating\nfactors should be applied when choosing rating of the machine. Different\nequipment providers give slightly different derating factors. Some variants are\npresented in the tables 1 and 2. In _DriveConstructor_ derating is done\nautomatically when the user sets the ambient- or the coolant temperature for the\ncomponents."
        },
        {
            content: "Ambient temperature",
            id: "ambient-temperature"
        },
        {
            content: "As the cable between the machine and the converter can be long (in special cases\nup to several km!) the environment can be quite different for the machine and\nthe converter, as well as for other components of the system. The machine for\nexample can be at the open air while the converter in a dry electric room with\nair conditioning or a container (Fig.1)."
        },
        {
            content: "_Fig.1. Container example._"
        },
        {
            content: "The coefficient of power derating with ambient temperature $$k_a$$ is defined as\npermissible output in % of rated output as function of ambient temperature\n$$T_a$$."
        },
        {
            content: "_Table 1. Air-cooled components. Power derating $$k_a$$ as function of ambient\ntemperature_."
        },
        {
            content: "| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 30               | 108%                           | 102%                |",
            table: "table-0"
        },
        {
            content: "| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 35               | 104%                           | 100%                |",
            table: "table-0"
        },
        {
            content: "| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 40               | 100%                           | 98%                 |",
            table: "table-0"
        },
        {
            content: "| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 45               | 96%                            | 92%                 |",
            table: "table-0"
        },
        {
            content: "| $$T_a ^\\circ C$$ | Electric machine & Transformer | Frequency converter |\n| ---------------- | ------------------------------ | ------------------- |\n| 50               | 92%                            | 84%                 |",
            table: "table-0"
        },
        {
            content: "When the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the table should be multiplied together."
        },
        {
            content: "Coolant temperature",
            id: "coolant-temperature"
        },
        {
            content: "Temperature of the cooling water at the input of the component cooling circuit.\nIn _DriveConstructor_ it can be varied in the range 20...50 $$^\\circ C$$ for EM,\nFC and transformers. The coefficient of power derating with coolant temperature\n$$k_w$$ is defined as permissible output in % of rated output as function of\ncoolant temperature $$T_w$$."
        },
        {
            content: "_Table 2. Water-cooled components. Power derating $$k_w$$ as function of coolant\ntemperature_."
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 20               | 110%             | 105%                | 105%        |",
            table: "table-1"
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 30               | 108%             | 104%                | 104%        |",
            table: "table-1"
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 35               | 104%             | 100%                | 100%        |",
            table: "table-1"
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 40               | 100%             | 92%                 | 100%        |",
            table: "table-1"
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 45               | 96%              | 84%                 | 96%         |",
            table: "table-1"
        },
        {
            content: "| $$T_c ^\\circ C$$ | Electric machine | Frequency converter | Transformer |\n| ---------------- | ---------------- | ------------------- | ----------- |\n| 50               | 92%              | 76%                 | 92%         |",
            table: "table-1"
        },
        {
            content: "When a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products $$k_h*k_a$$ and $$k_h*k_w$$ should be\ntaken as the overall overload. For example if $$k_h$$=90% and $$k_a$$=80%, the\nproduct $$k_h*k_a$$ is 0.9\\*0.8=0.72 or 72%."
        },
        {
            content: "Temperature of the coolant may help to solve the high-altitude problem. It is\npossible to compensate high altitude with lower temperature of the coolant."
        },
        {
            content: "There is also PWM frequency derating, though this functionality is not included\nin _DriveConstructor_."
        }
    ];
;
const toc = (props)=>[
        {
            depth: 4,
            url: "#ambient-temperature",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "Ambient temperature"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 4,
            url: "#coolant-temperature",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "Coolant temperature"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        }
    ];
function _createMdxContent(props) {
    const _components = {
        annotation: "annotation",
        em: "em",
        h4: "h4",
        img: "img",
        math: "math",
        mi: "mi",
        mo: "mo",
        mrow: "mrow",
        msub: "msub",
        msubsup: "msubsup",
        msup: "msup",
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
                    "When the component is expected to work at high ambient temperatures de-rating\nfactors should be applied when choosing rating of the machine. Different\nequipment providers give slightly different derating factors. Some variants are\npresented in the tables 1 and 2. In ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "DriveConstructor"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 8,
                        columnNumber: 37
                    }, this),
                    " derating is done\nautomatically when the user sets the ambient- or the coolant temperature for the\ncomponents."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 5,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h4, {
                id: "ambient-temperature",
                children: "Ambient temperature"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 12,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "As the cable between the machine and the converter can be long (in special cases\nup to several km!) the environment can be quite different for the machine and\nthe converter, as well as for other components of the system. The machine for\nexample can be at the open air while the converter in a dry electric room with\nair conditioning or a container (Fig.1)."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 14,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.img, {
                        alt: "doc-container",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"]
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 20,
                        columnNumber: 1
                    }, this),
                    " ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "Fig.1. Container example."
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 20,
                        columnNumber: 42
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 20,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "The coefficient of power derating with ambient temperature ",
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "a"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        children: "a"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    " is defined as\npermissible output in % of rated output as function of ambient temperature\n",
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
                                                            children: "T"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "a"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "T_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                height: "0.8333em",
                                                verticalAlign: "-0.15em"
                                            }
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "mord mathnormal",
                                                    style: {
                                                        marginRight: "0.1389em"
                                                    },
                                                    children: "T"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                marginLeft: "-0.1389em",
                                                                                marginRight: "0.05em"
                                                                            },
                                                                            children: [
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "pstrut",
                                                                                    style: {
                                                                                        height: "2.7em"
                                                                                    }
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        children: "a"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 22,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: [
                            "Table 1. Air-cooled components. Power derating ",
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
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                    children: "a"
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                        encoding: "application/x-tex",
                                                        children: "k_a"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this),
                                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "sizing reset-size6 size3 mtight",
                                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                className: "mord mathnormal mtight",
                                                                                                children: "a"
                                                                                            }, undefined, false, {
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this)
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    ]
                                                                                }, undefined, true, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                className: "vlist-s",
                                                                                children: "​"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-r",
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.15em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this),
                            " as function of ambient\ntemperature"
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 26,
                        columnNumber: 1
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 26,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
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
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msubsup, {
                                                                        children: [
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                                children: "T"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                                children: "a"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                                                children: "∘"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                        children: "C"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                                encoding: "application/x-tex",
                                                                children: "T_a ^\\circ C"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                height: "0.9303em",
                                                                verticalAlign: "-0.247em"
                                                            }
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "mord",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "mord mathnormal",
                                                                    style: {
                                                                        marginRight: "0.1389em"
                                                                    },
                                                                    children: "T"
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                            height: "0.6741em"
                                                                                        },
                                                                                        children: [
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                style: {
                                                                                                    top: "-2.453em",
                                                                                                    marginLeft: "-0.1389em",
                                                                                                    marginRight: "0.05em"
                                                                                                },
                                                                                                children: [
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "pstrut",
                                                                                                        style: {
                                                                                                            height: "2.7em"
                                                                                                        }
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this),
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                            className: "mord mathnormal mtight",
                                                                                                            children: "a"
                                                                                                        }, undefined, false, {
                                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                        }, this)
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, undefined, true, {
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this),
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                style: {
                                                                                                    top: "-3.063em",
                                                                                                    marginRight: "0.05em"
                                                                                                },
                                                                                                children: [
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "pstrut",
                                                                                                        style: {
                                                                                                            height: "2.7em"
                                                                                                        }
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this),
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                            className: "mbin mtight",
                                                                                                            children: "∘"
                                                                                                        }, undefined, false, {
                                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                        }, this)
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, undefined, true, {
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this)
                                                                                        ]
                                                                                    }, undefined, true, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "vlist-s",
                                                                                        children: "​"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                className: "vlist-r",
                                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "vlist",
                                                                                    style: {
                                                                                        height: "0.247em"
                                                                                    },
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "mord mathnormal",
                                                            style: {
                                                                marginRight: "0.0715em"
                                                            },
                                                            children: "C"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 29,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Electric machine & Transformer"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 29,
                                    columnNumber: 20
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Frequency converter"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 29,
                                    columnNumber: 53
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                            lineNumber: 29,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 29,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "30"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 31,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "108%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 31,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "102%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 31,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 31,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "35"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 32,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "104%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 32,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 32,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 32,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "40"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 33,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 33,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "98%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 33,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 33,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "45"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 34,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "96%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 34,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 34,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 34,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 35,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 35,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "84%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 35,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 35,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 31,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 29,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "When the component needs to be de-rated for both temperature and altitude, the\nde-rating factors given in the table should be multiplied together."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 37,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h4, {
                id: "coolant-temperature",
                children: "Coolant temperature"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 40,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "Temperature of the cooling water at the input of the component cooling circuit.\nIn ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "DriveConstructor"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 43,
                        columnNumber: 4
                    }, this),
                    " it can be varied in the range 20...50 ",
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
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msup, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mrow, {}, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                                children: "∘"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                        children: "C"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "^\\circ C"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                height: "0.6833em"
                                            }
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this),
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "msupsub",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                        className: "vlist-t",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "vlist-r",
                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist",
                                                                style: {
                                                                    height: "0.6741em"
                                                                },
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    style: {
                                                                        top: "-3.063em",
                                                                        marginRight: "0.05em"
                                                                    },
                                                                    children: [
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "pstrut",
                                                                            style: {
                                                                                height: "2.7em"
                                                                            }
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "sizing reset-size6 size3 mtight",
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                className: "mbin mtight",
                                                                                children: "∘"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord mathnormal",
                                            style: {
                                                marginRight: "0.0715em"
                                            },
                                            children: "C"
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    " for EM,\nFC and transformers. The coefficient of power derating with coolant temperature\n",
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "w"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_w"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    " is defined as permissible output in % of rated output as function of\ncoolant temperature ",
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
                                                            children: "T"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "w"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "T_w"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                height: "0.8333em",
                                                verticalAlign: "-0.15em"
                                            }
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                            className: "mord",
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                    className: "mord mathnormal",
                                                    style: {
                                                        marginRight: "0.1389em"
                                                    },
                                                    children: "T"
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                marginLeft: "-0.1389em",
                                                                                marginRight: "0.05em"
                                                                            },
                                                                            children: [
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "pstrut",
                                                                                    style: {
                                                                                        height: "2.7em"
                                                                                    }
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 42,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: [
                            "Table 2. Water-cooled components. Power derating ",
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
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                    children: "w"
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                        encoding: "application/x-tex",
                                                        children: "k_w"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        }, undefined, false, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this)
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    ]
                                                                                }, undefined, true, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                className: "vlist-s",
                                                                                children: "​"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-r",
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist",
                                                                            style: {
                                                                                height: "0.15em"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this),
                            " as function of coolant\ntemperature"
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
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
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msubsup, {
                                                                        children: [
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                                children: "T"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                                children: "c"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                                                children: "∘"
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                        children: "C"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                                encoding: "application/x-tex",
                                                                children: "T_c ^\\circ C"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                height: "0.9303em",
                                                                verticalAlign: "-0.247em"
                                                            }
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "mord",
                                                            children: [
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "mord mathnormal",
                                                                    style: {
                                                                        marginRight: "0.1389em"
                                                                    },
                                                                    children: "T"
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                            height: "0.6741em"
                                                                                        },
                                                                                        children: [
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                style: {
                                                                                                    top: "-2.453em",
                                                                                                    marginLeft: "-0.1389em",
                                                                                                    marginRight: "0.05em"
                                                                                                },
                                                                                                children: [
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "pstrut",
                                                                                                        style: {
                                                                                                            height: "2.7em"
                                                                                                        }
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this),
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                            className: "mord mathnormal mtight",
                                                                                                            children: "c"
                                                                                                        }, undefined, false, {
                                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                        }, this)
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, undefined, true, {
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this),
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                style: {
                                                                                                    top: "-3.063em",
                                                                                                    marginRight: "0.05em"
                                                                                                },
                                                                                                children: [
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "pstrut",
                                                                                                        style: {
                                                                                                            height: "2.7em"
                                                                                                        }
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this),
                                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                                            className: "mbin mtight",
                                                                                                            children: "∘"
                                                                                                        }, undefined, false, {
                                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                        }, this)
                                                                                                    }, undefined, false, {
                                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, undefined, true, {
                                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                            }, this)
                                                                                        ]
                                                                                    }, undefined, true, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "vlist-s",
                                                                                        children: "​"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this),
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                className: "vlist-r",
                                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "vlist",
                                                                                    style: {
                                                                                        height: "0.247em"
                                                                                    },
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            }, undefined, false, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        ]
                                                                    }, undefined, true, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                            className: "mord mathnormal",
                                                            style: {
                                                                marginRight: "0.0715em"
                                                            },
                                                            children: "C"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 51,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Electric machine"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 51,
                                    columnNumber: 20
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Frequency converter"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 51,
                                    columnNumber: 39
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Transformer"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                    lineNumber: 51,
                                    columnNumber: 61
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                            lineNumber: 51,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 51,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "20"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 53,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "110%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 53,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "105%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 53,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "105%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 53,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 53,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "30"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 54,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "108%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 54,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "104%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 54,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "104%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 54,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 54,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "35"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 55,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "104%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 55,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 55,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 55,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 55,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "40"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 56,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 56,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 56,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 56,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 56,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "45"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 57,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "96%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 57,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "84%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 57,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "96%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 57,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 57,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 58,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 58,
                                        columnNumber: 20
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "76%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 58,
                                        columnNumber: 39
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "92%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                        lineNumber: 58,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                                lineNumber: 58,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 53,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 51,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "When a component, like liquid-cooled FC, has both air- and water-cooled parts,\nderating should be calculated for both parts of the respective ambient- and\ncoolant temperatures. In addition derating for altitude (if needed) should be\nimplemented. Smallest of the products ",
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
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                        children: "∗"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "a"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h*k_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mbin",
                                                children: "∗"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "a"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                        children: "∗"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "w"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h*k_w"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mbin",
                                                children: "∗"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    " should be\ntaken as the overall overload. For example if ",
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "h"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        children: "h"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    "=90% and ",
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
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this),
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                            children: "a"
                                                        }, undefined, false, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    ]
                                                }, undefined, true, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this),
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                    className: "sizing reset-size6 size3 mtight",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "mord mathnormal mtight",
                                                                                        children: "a"
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                }, undefined, false, {
                                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                }, this)
                                                                            ]
                                                                        }, undefined, true, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this),
                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist-s",
                                                                        children: "​"
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                ]
                                                            }, undefined, true, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                className: "vlist-r",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist",
                                                                    style: {
                                                                        height: "0.15em"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                }, undefined, false, {
                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                }, this)
                                            ]
                                        }, undefined, true, {
                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                        }, this)
                                    ]
                                }, undefined, true, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    "=80%, the\nproduct ",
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
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "h"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mo, {
                                                        children: "∗"
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this),
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.msub, {
                                                        children: [
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "k"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this),
                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.mi, {
                                                                children: "a"
                                                            }, undefined, false, {
                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                            }, this)
                                                        ]
                                                    }, undefined, true, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.annotation, {
                                                encoding: "application/x-tex",
                                                children: "k_h*k_a"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                }, this)
                            }, undefined, false, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "h"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mbin",
                                                children: "∗"
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                className: "mspace",
                                                style: {
                                                    marginRight: "0.2222em"
                                                }
                                            }, undefined, false, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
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
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this),
                                                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                        className: "sizing reset-size6 size3 mtight",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                                            className: "mord mathnormal mtight",
                                                                                            children: "a"
                                                                                        }, undefined, false, {
                                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                        }, this)
                                                                                    }, undefined, false, {
                                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                                    }, this)
                                                                                ]
                                                                            }, undefined, true, {
                                                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                            }, this)
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this),
                                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                            className: "vlist-s",
                                                                            children: "​"
                                                                        }, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    ]
                                                                }, undefined, true, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this),
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                    className: "vlist-r",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {
                                                                        className: "vlist",
                                                                        style: {
                                                                            height: "0.15em"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.span, {}, undefined, false, {
                                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                        }, this)
                                                                    }, undefined, false, {
                                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                    }, this)
                                                                }, undefined, false, {
                                                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                                }, this)
                                                            ]
                                                        }, undefined, true, {
                                                            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                        }, this)
                                                    }, undefined, false, {
                                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                                    }, this)
                                                ]
                                            }, undefined, true, {
                                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                            }, this)
                                        ]
                                    }, undefined, true, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
                    }, this),
                    " is 0.9*0.8=0.72 or 72%."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 60,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Temperature of the coolant may help to solve the high-altitude problem. It is\npossible to compensate high altitude with lower temperature of the coolant."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 67,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    "There is also PWM frequency derating, though this functionality is not included\nin ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "DriveConstructor"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                        lineNumber: 71,
                        columnNumber: 4
                    }, this),
                    "."
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
                lineNumber: 70,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx",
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
            fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
        }, this)
    }, undefined, false, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/textbook/components/ambient-coolant.mdx"
    }, this) : _createMdxContent(props);
}
}),"[project]/content/docs/textbook/components/images/container.png.mjs { IMAGE => \"[project]/content/docs/textbook/components/images/container.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object with data url, ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/content/docs/textbook/components/images/container.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$textbook$2f$components$2f$images$2f$container$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1228,
    height: 819,
    blurWidth: 8,
    blurHeight: 5,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAIAAAD38zoCAAAAiElEQVR42gF9AIL/AP////////////38/Pj49+vr6vr6+f///wD////w8PDo6Obo6OPa2dXNy8fp6Of///8A/f39xsbHoqKhxcO+tbSwo6Kfvrq07ezpAOXl5J+enJeVlLeyq4WCf4OCgMnGw/v6+gD8/Pzn5uXAu7W0qp63r6bd2tj8/Pv///+1AWS0fFUO+QAAAABJRU5ErkJggg=="
};
}),"[externals]/node:async_hooks [external] (node:async_hooks, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),"[project]/content/docs/textbook/components/images/container.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/container.3q01rln4hvox2.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1x4zbf-_p-8-i._.js.map
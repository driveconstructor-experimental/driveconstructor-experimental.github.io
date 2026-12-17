module.exports=[(()=>{"use strict";return["[project]/content/docs/exercises/conveyors.mdx.js?macro_id=src%2Fapp%2Fdocs%2Fsource%2Ets%23docs [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/content/docs/exercises/images/C1.png.mjs { IMAGE => "[project]/content/docs/exercises/images/C1.png (static in ecmascript, tag client)" } [app-rsc] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/content/docs/exercises/images/C5.png.mjs { IMAGE => "[project]/content/docs/exercises/images/C5.png (static in ecmascript, tag client)" } [app-rsc] (structured image object with data url, ecmascript)');
;
let frontmatter = {
    "title": "Conveyors",
    "description": "Conveyors exercises"
};
;
function _markdown(props) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fumadocs$2d$core$2f$dist$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asMarkdown"])()) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            "## C-1. Design for constrained space [#c-1-design-for-constrained-space]\n\nDesign drive system for the conveyor situated in a narrow passage. L = 120 cm\n(see the sketch).\n\n![doc-c1](<",
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
            ">) _Fig.1. Explanation for the task._\n\nAvailable information:\n\n- One drum to be driven\n- No overloads, duty cycle - 100%\n- Dusty environment, abundant heat removal capability, wet floor\n- Grid 400 V\n- Distance between the driven drum of the conveyor and the FC (cable length) -\n  30 m\n- Rated torque 10 kNm\n- Speeds: min - 200 rpm, max - 250 rpm\n- Cooling water available\n\nDesign for: (A) Design system for lowest cost. (B) Design system for highest\nefficiency\n\n## C-2.Design for applications with different duties [#c-2design-for-applications-with-different-duties]\n\nDesign drive system for the three conveyors with different duties (a) duty 100%,\n(b) 70%, (c) 50%. Duty cycle period - 1 min.\n\nAvailable information:\n\n- One drum to be driven\n- Rated torque 50 kNm\n- Speeds: min - 75 rpm, max -150 rpm\n- No overloads\n- Air-conditioned clean power house, abundant heat removal capability\n- Grid 400 V\n- Distance of conveyor from FC (cable length) - 40 m\n- Cooling water not available\n\nUse helical gearbox with ratio 1:5.\n\nSummarize the data in a table like the one below. Explain the results.\n\n| Case | Duty | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---- | ---------- | ------- | ---------- | ------- | ---------- |\n| 1    | 100% |            |         |            |         |            |\n| 2    | 70%  |            |         |            |         |            |\n| 3    | 50%  |            |         |            |         |            |\n\n## C-3.Design for applications with different overloads [#c-3design-for-applications-with-different-overloads]\n\nYou are chief engineer at a plant. Design drive system for the five conveyors.\nDesign for the following overload variants:\n\n- (a) No overloads (0%),\n- (b) 100% 2 sec each 1 min,\n- (c) 100% 1 min each 10 min,\n- (d) 100% 2 min each 20 min.\n- (e) 50% 1 min each 10 min.\n\nAvailable information:\n\n- One drum to be driven\n- Rated torque 10 kNm\n- Speeds: min - 400 rpm, max - 630 rpm\n- Duty 100%\n- Air-conditioned clear power house, abundant heat removal capability\n- Grid 400 V\n- Distance pump from FC (cable length) - 40 m\n- Cooling water not available\n\nExplain the results.\n\n| Case | Overload               | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---------------------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 1    | No                     |            |         |            |         |            |\n| 2    | 100% 2 sec each 1 min  |            |         |            |         |            |\n| 3    | 100% 1 min each 10 min |            |         |            |         |            |\n| 4    | 100% 5 min each 20 min |            |         |            |         |            |\n| 5    | 50% 1 min each 10 min  |            |         |            |         |            |\n\n## C-4. Design for lowest system cost [#c-4-design-for-lowest-system-cost]\n\nDesign drive system for the four conveyors with different speeds (the same\npower).\n\nGiven parameters:\n\n- No overloads\n- Duty - 100% (uninterruptible operation)\n- Location/environment - clean room\n- Grid - 690 V\n- Cooling water not available\n- Speeds and torques according to the table:\n\n| Case | speed, rpm | torque, kNm |\n| ---- | ---------- | ----------- |\n| 1    | 100...500  | 10          |\n| 2    | 300...500  | 10          |\n| 3    | 20...100   | 50          |\n| 4    | 70...100   | 50          |\n\nDesign for: lowest investment cost (CAPEX). Assume energy efficiency is not\nimportant. Present total system efficiency at 100% load, 50% load\n\n## C-5. Design for long and short cables [#c-5-design-for-long-and-short-cables]\n\nDesign drive system for the conveyor with two drums to be driven. Load sharing\n50/50%. You are free to choose where the drive and the transformer (if any) will\nbe located. Also free to choose voltage level.\n\nNote: only one possible variant is shown on the sketch in Fig.1.\n\n![doc-c5](<",
            __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
            ">) _Fig.1. Explanation of the task._\n\nAvailable information:\n\n- Rated torque 60 kNm (for the total conveyor)\n- Operational speeds 40 - 200 rpm\n- 20% overloads\n- Duty cycle - 100%\n- Choose between two power houses with 6000 V and 690 V voltage sources\n- Power houses: constrained space (try to minimize footprint)\n\nDesign the system for lowest cost.\n"
        ]
    }, undefined, true, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
    }, this);
}
const structuredData = (props)=>[
        {
            content: "C-1. Design for constrained space",
            id: "c-1-design-for-constrained-space"
        },
        {
            content: "Design drive system for the conveyor situated in a narrow passage. L = 120 cm\n(see the sketch)."
        },
        {
            content: "_Fig.1. Explanation for the task._"
        },
        {
            content: "Available information:"
        },
        {
            content: "One drum to be driven"
        },
        {
            content: "No overloads, duty cycle - 100%"
        },
        {
            content: "Dusty environment, abundant heat removal capability, wet floor"
        },
        {
            content: "Grid 400 V"
        },
        {
            content: "Distance between the driven drum of the conveyor and the FC (cable length) -\n30 m"
        },
        {
            content: "Rated torque 10 kNm"
        },
        {
            content: "Speeds: min - 200 rpm, max - 250 rpm"
        },
        {
            content: "Cooling water available"
        },
        {
            content: "Design for: (A) Design system for lowest cost. (B) Design system for highest\nefficiency"
        },
        {
            content: "C-2.Design for applications with different duties",
            id: "c-2design-for-applications-with-different-duties"
        },
        {
            content: "Design drive system for the three conveyors with different duties (a) duty 100%,\n(b) 70%, (c) 50%. Duty cycle period - 1 min."
        },
        {
            content: "Available information:"
        },
        {
            content: "One drum to be driven"
        },
        {
            content: "Rated torque 50 kNm"
        },
        {
            content: "Speeds: min - 75 rpm, max -150 rpm"
        },
        {
            content: "No overloads"
        },
        {
            content: "Air-conditioned clean power house, abundant heat removal capability"
        },
        {
            content: "Grid 400 V"
        },
        {
            content: "Distance of conveyor from FC (cable length) - 40 m"
        },
        {
            content: "Cooling water not available"
        },
        {
            content: "Use helical gearbox with ratio 1:5."
        },
        {
            content: "Summarize the data in a table like the one below. Explain the results."
        },
        {
            content: "| Case | Duty | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---- | ---------- | ------- | ---------- | ------- | ---------- |\n| 1    | 100% |            |         |            |         |            |",
            table: "table-0"
        },
        {
            content: "| Case | Duty | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---- | ---------- | ------- | ---------- | ------- | ---------- |\n| 2    | 70%  |            |         |            |         |            |",
            table: "table-0"
        },
        {
            content: "| Case | Duty | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---- | ---------- | ------- | ---------- | ------- | ---------- |\n| 3    | 50%  |            |         |            |         |            |",
            table: "table-0"
        },
        {
            content: "C-3.Design for applications with different overloads",
            id: "c-3design-for-applications-with-different-overloads"
        },
        {
            content: "You are chief engineer at a plant. Design drive system for the five conveyors.\nDesign for the following overload variants:"
        },
        {
            content: "(a) No overloads (0%),"
        },
        {
            content: "(b) 100% 2 sec each 1 min,"
        },
        {
            content: "(c) 100% 1 min each 10 min,"
        },
        {
            content: "(d) 100% 2 min each 20 min."
        },
        {
            content: "(e) 50% 1 min each 10 min."
        },
        {
            content: "Available information:"
        },
        {
            content: "One drum to be driven"
        },
        {
            content: "Rated torque 10 kNm"
        },
        {
            content: "Speeds: min - 400 rpm, max - 630 rpm"
        },
        {
            content: "Duty 100%"
        },
        {
            content: "Air-conditioned clear power house, abundant heat removal capability"
        },
        {
            content: "Grid 400 V"
        },
        {
            content: "Distance pump from FC (cable length) - 40 m"
        },
        {
            content: "Cooling water not available"
        },
        {
            content: "Explain the results."
        },
        {
            content: "| Case | Overload | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | -------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 1    | No       |            |         |            |         |            |",
            table: "table-1"
        },
        {
            content: "| Case | Overload              | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | --------------------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 2    | 100% 2 sec each 1 min |            |         |            |         |            |",
            table: "table-1"
        },
        {
            content: "| Case | Overload               | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---------------------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 3    | 100% 1 min each 10 min |            |         |            |         |            |",
            table: "table-1"
        },
        {
            content: "| Case | Overload               | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | ---------------------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 4    | 100% 5 min each 20 min |            |         |            |         |            |",
            table: "table-1"
        },
        {
            content: "| Case | Overload              | Motor type | FC type | Cost motor | Cost FC | Cost total |\n| ---- | --------------------- | ---------- | ------- | ---------- | ------- | ---------- |\n| 5    | 50% 1 min each 10 min |            |         |            |         |            |",
            table: "table-1"
        },
        {
            content: "C-4. Design for lowest system cost",
            id: "c-4-design-for-lowest-system-cost"
        },
        {
            content: "Design drive system for the four conveyors with different speeds (the same\npower)."
        },
        {
            content: "Given parameters:"
        },
        {
            content: "No overloads"
        },
        {
            content: "Duty - 100% (uninterruptible operation)"
        },
        {
            content: "Location/environment - clean room"
        },
        {
            content: "Grid - 690 V"
        },
        {
            content: "Cooling water not available"
        },
        {
            content: "Speeds and torques according to the table:"
        },
        {
            content: "| Case | speed, rpm | torque, kNm |\n| ---- | ---------- | ----------- |\n| 1    | 100...500  | 10          |",
            table: "table-2"
        },
        {
            content: "| Case | speed, rpm | torque, kNm |\n| ---- | ---------- | ----------- |\n| 2    | 300...500  | 10          |",
            table: "table-2"
        },
        {
            content: "| Case | speed, rpm | torque, kNm |\n| ---- | ---------- | ----------- |\n| 3    | 20...100   | 50          |",
            table: "table-2"
        },
        {
            content: "| Case | speed, rpm | torque, kNm |\n| ---- | ---------- | ----------- |\n| 4    | 70...100   | 50          |",
            table: "table-2"
        },
        {
            content: "Design for: lowest investment cost (CAPEX). Assume energy efficiency is not\nimportant. Present total system efficiency at 100% load, 50% load"
        },
        {
            content: "C-5. Design for long and short cables",
            id: "c-5-design-for-long-and-short-cables"
        },
        {
            content: "Design drive system for the conveyor with two drums to be driven. Load sharing\n50/50%. You are free to choose where the drive and the transformer (if any) will\nbe located. Also free to choose voltage level."
        },
        {
            content: "Note: only one possible variant is shown on the sketch in Fig.1."
        },
        {
            content: "_Fig.1. Explanation of the task._"
        },
        {
            content: "Available information:"
        },
        {
            content: "Rated torque 60 kNm (for the total conveyor)"
        },
        {
            content: "Operational speeds 40 - 200 rpm"
        },
        {
            content: "20% overloads"
        },
        {
            content: "Duty cycle - 100%"
        },
        {
            content: "Choose between two power houses with 6000 V and 690 V voltage sources"
        },
        {
            content: "Power houses: constrained space (try to minimize footprint)"
        },
        {
            content: "Design the system for lowest cost."
        }
    ];
;
;
const toc = (props)=>[
        {
            depth: 2,
            url: "#c-1-design-for-constrained-space",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "C-1. Design for constrained space"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 2,
            url: "#c-2design-for-applications-with-different-duties",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "C-2.Design for applications with different duties"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 2,
            url: "#c-3design-for-applications-with-different-overloads",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "C-3.Design for applications with different overloads"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 2,
            url: "#c-4-design-for-lowest-system-cost",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "C-4. Design for lowest system cost"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        },
        {
            depth: 2,
            url: "#c-5-design-for-long-and-short-cables",
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                children: "C-5. Design for long and short cables"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
            }, ("TURBOPACK compile-time value", void 0))
        }
    ];
function _createMdxContent(props) {
    const _components = {
        em: "em",
        h2: "h2",
        img: "img",
        li: "li",
        p: "p",
        table: "table",
        tbody: "tbody",
        td: "td",
        th: "th",
        thead: "thead",
        tr: "tr",
        ul: "ul",
        ...props.components
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h2, {
                id: "c-1-design-for-constrained-space",
                children: "C-1. Design for constrained space"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 6,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design drive system for the conveyor situated in a narrow passage. L = 120 cm\n(see the sketch)."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 8,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.img, {
                        alt: "doc-c1",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"]
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 11,
                        columnNumber: 1
                    }, this),
                    " ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "Fig.1. Explanation for the task."
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 11,
                        columnNumber: 28
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 11,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Available information:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 13,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "One drum to be driven"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 15,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "No overloads, duty cycle - 100%"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 16,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Dusty environment, abundant heat removal capability, wet floor"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 17,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Grid 400 V"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 18,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Distance between the driven drum of the conveyor and the FC (cable length) -\n30 m"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 19,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Rated torque 10 kNm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 21,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Speeds: min - 200 rpm, max - 250 rpm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 22,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Cooling water available"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 23,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 15,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design for: (A) Design system for lowest cost. (B) Design system for highest\nefficiency"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 25,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h2, {
                id: "c-2design-for-applications-with-different-duties",
                children: "C-2.Design for applications with different duties"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 28,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design drive system for the three conveyors with different duties (a) duty 100%,\n(b) 70%, (c) 50%. Duty cycle period - 1 min."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 30,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Available information:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 33,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "One drum to be driven"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 35,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Rated torque 50 kNm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 36,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Speeds: min - 75 rpm, max -150 rpm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 37,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "No overloads"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 38,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Air-conditioned clean power house, abundant heat removal capability"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 39,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Grid 400 V"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 40,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Distance of conveyor from FC (cable length) - 40 m"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 41,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Cooling water not available"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 42,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 35,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Use helical gearbox with ratio 1:5."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 44,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Summarize the data in a table like the one below. Explain the results."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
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
                                    children: "Case"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Duty"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 8
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Motor type"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "FC type"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 28
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost motor"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 38
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost FC"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 51
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost total"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 48,
                                    columnNumber: 61
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                            lineNumber: 48,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 48,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "1"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 15
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 28
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 38
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 51
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 50,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 50,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "2"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "70%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 28
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 38
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 51
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 51,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 51,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "3"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50%"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 28
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 38
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 51
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 52,
                                        columnNumber: 61
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 52,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 50,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 48,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h2, {
                id: "c-3design-for-applications-with-different-overloads",
                children: "C-3.Design for applications with different overloads"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 54,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "You are chief engineer at a plant. Design drive system for the five conveyors.\nDesign for the following overload variants:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 56,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "(a) No overloads (0%),"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 59,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "(b) 100% 2 sec each 1 min,"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 60,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "(c) 100% 1 min each 10 min,"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 61,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "(d) 100% 2 min each 20 min."
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 62,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "(e) 50% 1 min each 10 min."
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 63,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 59,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Available information:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 65,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "One drum to be driven"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 67,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Rated torque 10 kNm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 68,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Speeds: min - 400 rpm, max - 630 rpm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 69,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Duty 100%"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 70,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Air-conditioned clear power house, abundant heat removal capability"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 71,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Grid 400 V"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 72,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Distance pump from FC (cable length) - 40 m"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 73,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Cooling water not available"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 74,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 67,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Explain the results."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 76,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Case"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Overload"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 8
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Motor type"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 33
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "FC type"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 46
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost motor"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 56
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost FC"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 69
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Cost total"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 78,
                                    columnNumber: 79
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                            lineNumber: 78,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 78,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "1"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "No"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 33
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 46
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 56
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 69
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 80,
                                        columnNumber: 79
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 80,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "2"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100% 2 sec each 1 min"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 33
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 46
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 56
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 69
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 81,
                                        columnNumber: 79
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 81,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "3"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100% 1 min each 10 min"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 33
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 46
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 56
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 69
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 82,
                                        columnNumber: 79
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 82,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "4"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100% 5 min each 20 min"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 33
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 46
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 56
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 69
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 83,
                                        columnNumber: 79
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 83,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "5"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50% 1 min each 10 min"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 33
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 46
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 56
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 69
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {}, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 84,
                                        columnNumber: 79
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 84,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 80,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 78,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h2, {
                id: "c-4-design-for-lowest-system-cost",
                children: "C-4. Design for lowest system cost"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 86,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design drive system for the four conveyors with different speeds (the same\npower)."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 88,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Given parameters:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 91,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "No overloads"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 93,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Duty - 100% (uninterruptible operation)"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 94,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Location/environment - clean room"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 95,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Grid - 690 V"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 96,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Cooling water not available"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 97,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Speeds and torques according to the table:"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 98,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 93,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.table, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.thead, {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "Case"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 100,
                                    columnNumber: 1
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "speed, rpm"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 100,
                                    columnNumber: 8
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.th, {
                                    children: "torque, kNm"
                                }, undefined, false, {
                                    fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                    lineNumber: 100,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, undefined, true, {
                            fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                            lineNumber: 100,
                            columnNumber: 1
                        }, this)
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 100,
                        columnNumber: 1
                    }, this),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tbody, {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "1"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 102,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "100...500"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 102,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "10"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 102,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 102,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "2"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 103,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "300...500"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 103,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "10"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 103,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 103,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "3"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 104,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "20...100"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 104,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 104,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 104,
                                columnNumber: 1
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.tr, {
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "4"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 105,
                                        columnNumber: 1
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "70...100"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 105,
                                        columnNumber: 8
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.td, {
                                        children: "50"
                                    }, undefined, false, {
                                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                        lineNumber: 105,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, undefined, true, {
                                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                                lineNumber: 105,
                                columnNumber: 1
                            }, this)
                        ]
                    }, undefined, true, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 102,
                        columnNumber: 1
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 100,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design for: lowest investment cost (CAPEX). Assume energy efficiency is not\nimportant. Present total system efficiency at 100% load, 50% load"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 107,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.h2, {
                id: "c-5-design-for-long-and-short-cables",
                children: "C-5. Design for long and short cables"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 110,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design drive system for the conveyor with two drums to be driven. Load sharing\n50/50%. You are free to choose where the drive and the transformer (if any) will\nbe located. Also free to choose voltage level."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 112,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Note: only one possible variant is shown on the sketch in Fig.1."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 116,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.img, {
                        alt: "doc-c5",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"]
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 118,
                        columnNumber: 1
                    }, this),
                    " ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.em, {
                        children: "Fig.1. Explanation of the task."
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 118,
                        columnNumber: 28
                    }, this)
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 118,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Available information:"
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 120,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.ul, {
                children: [
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Rated torque 60 kNm (for the total conveyor)"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 122,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Operational speeds 40 - 200 rpm"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 123,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "20% overloads"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 124,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Duty cycle - 100%"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 125,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Choose between two power houses with 6000 V and 690 V voltage sources"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 126,
                        columnNumber: 1
                    }, this),
                    "\n",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.li, {
                        children: "Power houses: constrained space (try to minimize footprint)"
                    }, undefined, false, {
                        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                        lineNumber: 127,
                        columnNumber: 1
                    }, this),
                    "\n"
                ]
            }, undefined, true, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 122,
                columnNumber: 1
            }, this),
            "\n",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(_components.p, {
                children: "Design the system for lowest cost."
            }, undefined, false, {
                fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
                lineNumber: 129,
                columnNumber: 1
            }, this)
        ]
    }, undefined, true, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx",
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
            fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
        }, this)
    }, undefined, false, {
        fileName: "/home/ag-libs/git/dc-docs/content/docs/exercises/conveyors.mdx"
    }, this) : _createMdxContent(props);
}
}),"[project]/content/docs/exercises/images/C1.png.mjs { IMAGE => \"[project]/content/docs/exercises/images/C1.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/content/docs/exercises/images/C1.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C1$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 520,
    height: 125,
    blurWidth: 8,
    blurHeight: 2,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAACCAIAAADq9gq6AAAAPUlEQVR42gEyAM3/APj5+PLz8/b39vn6+fr6+uDh4PDx79/f3gDY7NX0+vbw+PLg7936+vrM2snJ5rzb3dlixivoUOx0LwAAAABJRU5ErkJggg=="
};
}),"[project]/content/docs/exercises/images/C5.png.mjs { IMAGE => \"[project]/content/docs/exercises/images/C5.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/content/docs/exercises/images/C5.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$docs$2f$exercises$2f$images$2f$C5$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1040,
    height: 206,
    blurWidth: 8,
    blurHeight: 2,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAACCAIAAADq9gq6AAAAPUlEQVR42gEyAM3/APv7+vn49/f29vf19ff29vf39vr7+vz8/ADu8Ovk5OPZ2dnd3d3e3t7f3t7u7+319/Ny5yy725MwTwAAAABJRU5ErkJggg=="
};
})]})(),"[externals]/node:async_hooks [external] (node:async_hooks, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),"[project]/content/docs/exercises/images/C1.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/C1.2nx3r-_yqid3u.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/content/docs/exercises/images/C5.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/C5.2-dsnkbyaesmj.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__01r3bxi4thdvz._.js.map
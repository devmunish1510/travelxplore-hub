module.exports = [
"[project]/src/components/blogs/BlogList.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$createcontentcontext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/createcontentcontext.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const BLOGS = [
    {
        id: 1,
        title: "Top 10 Places to Visit in Bali",
        excerpt: "Discover the most beautiful beaches, temples, waterfalls, and hidden gems in Bali for your next tropical escape.",
        author: "TravelXplore",
        date: "Aug 10, 2025",
        coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 2,
        title: "How to Plan a Budget-Friendly Europe Trip",
        excerpt: "A practical guide to traveling across Europe on a budget, including transport, food, and accommodation tips.",
        author: "Explorer Team",
        date: "Aug 05, 2025",
        coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 3,
        title: "Best Hill Stations in India You Must Visit",
        excerpt: "From Manali to Munnar, explore India's most scenic hill stations for summer and winter vacations.",
        author: "TravelXplore",
        date: "Jul 30, 2025",
        coverImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 4,
        title: "Solo Travel Guide for First-Time Travelers",
        excerpt: "Everything you need to know before taking your first solo trip, including safety tips and planning advice.",
        author: "Nomad Diaries",
        date: "Jul 25, 2025",
        coverImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 5,
        title: "Top Beach Destinations Around the World",
        excerpt: "A curated list of the world’s most stunning beaches, from Maldives to Bora Bora.",
        author: "Ocean Trails",
        date: "Jul 20, 2025",
        coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 6,
        title: "Backpacking Southeast Asia: Complete Guide",
        excerpt: "Countries to visit, budgets, visas, and cultural tips for backpacking Southeast Asia.",
        author: "Backpack Hub",
        date: "Jul 15, 2025",
        coverImage: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 7,
        title: "Luxury Travel vs Budget Travel: What to Choose?",
        excerpt: "A detailed comparison to help you decide which travel style fits your personality and budget.",
        author: "TravelXplore",
        date: "Jul 10, 2025",
        coverImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 8,
        title: "Best Time to Visit Switzerland",
        excerpt: "Season-by-season breakdown of Switzerland to help you plan the perfect trip.",
        author: "Alpine Routes",
        date: "Jul 05, 2025",
        coverImage: "https://images.unsplash.com/photo-1500048993959-d6b5d3f6a89d?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 9,
        title: "Top Travel Mistakes to Avoid",
        excerpt: "Learn from common travel mistakes and make your journeys smoother and stress-free.",
        author: "Explorer Team",
        date: "Jun 30, 2025",
        coverImage: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 10,
        title: "Best Food Destinations for Travelers",
        excerpt: "Explore cities and countries known for unforgettable food experiences.",
        author: "Food & Travel",
        date: "Jun 25, 2025",
        coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 11,
        title: "Complete Guide to Traveling with Family",
        excerpt: "Tips for planning stress-free family trips with kids and elders.",
        author: "Family Travel Co.",
        date: "Jun 20, 2025",
        coverImage: "https://images.unsplash.com/photo-1500534314209-a26db0f5c43c?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 12,
        title: "Hidden Travel Gems You’ve Never Heard Of",
        excerpt: "Unexplored destinations across the world that deserve a spot on your bucket list.",
        author: "Hidden Trails",
        date: "Jun 15, 2025",
        coverImage: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80"
    }
];
function BlogList() {
    const { openModal } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$createcontentcontext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCreateContent"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "blog-list",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-list-top",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "blog-list-header",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Travel Blogs"
                            }, void 0, false, {
                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Stories, guides, and tips from travelers around the world"
                            }, void 0, false, {
                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "add-blog-btn",
                        onClick: ()=>openModal("blog"),
                        children: "+ Add Blog"
                    }, void 0, false, {
                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                        lineNumber: 149,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/blogs/BlogList.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-grid",
                children: BLOGS.map((blog)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "blog-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: blog.coverImage,
                                alt: blog.title,
                                className: "blog-image"
                            }, void 0, false, {
                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blog-content",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: blog.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                                        lineNumber: 164,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "blog-excerpt",
                                        children: blog.excerpt
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "blog-meta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: blog.author
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                                lineNumber: 168,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "•"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                                lineNumber: 169,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: blog.date
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                                lineNumber: 170,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/blogs/BlogList.tsx",
                                lineNumber: 163,
                                columnNumber: 13
                            }, this)
                        ]
                    }, blog.id, true, {
                        fileName: "[project]/src/components/blogs/BlogList.tsx",
                        lineNumber: 156,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/blogs/BlogList.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/blogs/BlogList.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_components_blogs_BlogList_tsx_a8ba8ae0._.js.map
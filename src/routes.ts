import React, { lazy } from "react";

export interface RouteConfig {
    path: string;
    name: string;
    element: React.LazyExoticComponent<React.FC>;
    /** Tailwind text color class used for active link highlighting */
    colorClass?: string;
}

// central list of routes used by the router and navigation
export const routes: RouteConfig[] = [
    {
        path: "/",
        name: "Home",
        element: lazy(() => import("./pages/Index")),
    },
    {
        path: "/gaming",
        name: "Gaming",
        element: lazy(() => import("./pages/Gaming")),
        colorClass: "text-gaming",
    },
    {
        path: "/defi",
        name: "DeFi",
        element: lazy(() => import("./pages/DeFi")),
        colorClass: "text-defi",
    },
    {
        path: "/nft-marketplace",
        name: "NFT Marketplace",
        element: lazy(() => import("./pages/NFTMarketplace")),
        colorClass: "text-nft",
    },
    {
        path: "/launchpad",
        name: "Launchpad",
        element: lazy(() => import("./pages/Launchpad")),
        colorClass: "text-primary",
    },
    {
        path: "/governance",
        name: "Governance",
        element: lazy(() => import("./pages/Governance")),
        colorClass: "text-accent",
    },
];

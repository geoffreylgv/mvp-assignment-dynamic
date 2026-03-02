# DevRel Engineer – MVP Improvement Proposal
**Candidate:** Geoffrey Logovi

## Overview

After reviewing the front-end implementation of the Dynamic MVP, I focused my improvements on strengthening:

* **Developer Experience (DX)**
* **Performance & Scalability**
* **UX Consistency**
* **Core Web3 Functionality**
* **Product & Business Value**

Rather than adding isolated features, I chose to improve foundational architecture and implement a functional wallet connection flow two areas that directly impact adoption, maintainability, and long-term growth.


# 1. Routing Architecture Refactor

## Why This Improvement?

During review, I observed:

* Routes and navigation links were duplicated across multiple files (App.tsx, Header.tsx, Footer.tsx, HeroSection.tsx).
* All pages were statically imported, increasing initial bundle size.
* Navigation styling and labels could easily drift out of sync.

This affected:

* Performance (all pages loaded upfront)
* Scalability (high maintenance friction)
* UX consistency (manual link management)

## What I Implemented

### Centralized Route Configuration (`routes.ts`)

Created a single source of truth:

```ts
export const routes: RouteConfig[] = [
  { path: "/", name: "Home", element: lazy(() => import("./pages/Index")) },
  { path: "/gaming", name: "Gaming", colorClass: "text-gaming", element: lazy(() => import("./pages/Gaming")) },
];
```

Each route now defines:

* Path
* Label
* Optional styling metadata
* Lazy-loaded component

### Lazy Loading with Suspense

* Wrapped `<Routes>` inside a `Suspense` boundary.
* Removed static page imports.
* Pages now load only when visited.

### Navigation Configuration

Header, Footer, and HeroSection now:

* Import `routes`
* Dynamically render navigation links
* Use shared metadata (name + colorClass)

This eliminates duplication and ensures consistency.

## Impact

| Area            | Before                   | After                      |
| --------------- | ------------------------ | -------------------------- |
| Initial Bundle  | All pages loaded upfront | Pages load on demand       |
| Route Updates   | 5+ files to edit         | Single configuration entry |
| Navigation Sync | Manual updates           | Auto-synced via config     |
| Dev Velocity    | Risk of stale links      | Faster, safer iteration    |

### Performance

Reduced unnecessary initial payload for users who don’t visit all sections.

### Scalability

New pages can be added with a single configuration entry.

### Design Consistency

Color highlighting and labels are now metadata-driven.


# 2. Wallet Connection Implementation

## Why This Improvement?

The UI included a “Connect Wallet” button, but no functional integration existed.

Adding a functional wallet flow:

* Enhances UX
* Improves product credibility
* Enables future smart contract interactions

## What I Implemented

### Created `useWallet` Hook

Encapsulates:

* Detection of `window.ethereum`
* `eth_requestAccounts` connection flow
* `accountsChanged` listener
* Disconnect handler
* Toast feedback integration

Example usage:

```ts
const { account, connect, disconnect } = useWallet();
```

### Updated Header UI

* Connect button triggers wallet connection
* Displays truncated wallet address when connected
* Disconnect clears state
* Mobile & desktop share identical behavior

### Toast Feedback

Users now receive:

* Connection success notification
* Error alerts
* Disconnect confirmation

## Impact

### UX

Users can now:

* Connect MetaMask
* See wallet state clearly
* Receive contextual feedback

### Technical Foundation

The hook enables future expansion:

* Balance display
* Network detection
* Authentication
* Contract interactions
* Token-gated features
* Gaming reward systems


# 3. Product & Strategic Impact

From a DevRel and business perspective, these improvements support:

### Faster Developer Onboarding

Clear architecture and reusable abstractions reduce cognitive load for contributors and ecosystem developers.

### Improved Perceived Maturity

Functional wallet integration increases trust and demo readiness.

###  Reduced Engineering Overhead

Centralized routing reduces maintenance cost and bug surface area.

### Ecosystem Growth Enablement

Performance improvements + scalable structure create a stronger base for:

* Hackathons
* SDK expansion
* Community integrations
* Developer adoption

# Conclusion

This improvement focuses on strengthening the MVP’s technical foundation while enhancing usability and preparing the platform for Web3 expansion.

By addressing performance, scalability, consistency, and wallet functionality, the platform is now:

* More maintainable
* More performant
* More developer-friendly
* More aligned with long-term ecosystem growth

I'm not saying I cover all this above completly, it remains work to do, indeed, I've worked in my area of predilection such the frontend and thought about the GTM. I look forward to discussing how Product & Strategic Impact can evolve into a structured DevRel and developer onboarding strategy for Dynamic.

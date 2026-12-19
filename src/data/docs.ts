export interface DocPage {
  slug: string;
  category: string;
  title: string;
  description: string;
  content: string;
}

export interface SidebarSection {
  title: string;
  items: { title: string; href: string }[];
}

export const sidebarSections: SidebarSection[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'What is Avert?', href: '/docs/getting-started/what-is-avert' },
      { title: 'Creating an Account', href: '/docs/getting-started/creating-an-account' },
      { title: 'Quick Start Guide', href: '/docs/getting-started/quick-start-guide' },
    ],
  },
  {
    title: 'Core Features',
    items: [
      { title: 'Dashboard & Feed', href: '/docs/core-features/dashboard-and-feed' },
      { title: 'Hives', href: '/docs/core-features/hives' },
      { title: 'Pills & Narratives', href: '/docs/core-features/pills-and-narratives' },
      { title: 'Attention Tracking', href: '/docs/core-features/attention-tracking' },
      { title: 'Trending & Discovery', href: '/docs/core-features/trending-and-discovery' },
    ],
  },
  {
    title: 'Trading',
    items: [
      { title: 'Wallet Management', href: '/docs/trading/wallet-management' },
      { title: 'Swapping Tokens', href: '/docs/trading/swapping-tokens' },
      { title: 'Autobot', href: '/docs/trading/autobot' },
      { title: 'Portfolio Tracking', href: '/docs/trading/portfolio-tracking' },
    ],
  },
  {
    title: 'Supported Chains',
    items: [
      { title: 'Solana', href: '/docs/supported-chains/solana' },
      { title: 'Ethereum', href: '/docs/supported-chains/ethereum' },
      { title: 'Base', href: '/docs/supported-chains/base' },
      { title: 'Robinhood Chain', href: '/docs/supported-chains/robinhood-chain' },
    ],
  },
  {
    title: 'Terminal',
    items: [
      { title: 'Using the Terminal', href: '/docs/terminal/using-the-terminal' },
      { title: 'Token Research', href: '/docs/terminal/token-research' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { title: 'Appearance & Themes', href: '/docs/settings/appearance-and-themes' },
      { title: 'Keywords & Alerts', href: '/docs/settings/keywords-and-alerts' },
      { title: 'Account Settings', href: '/docs/settings/account-settings' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { title: 'FAQ', href: '/docs/resources/faq' },
      { title: 'Troubleshooting', href: '/docs/resources/troubleshooting' },
      { title: 'Support', href: '/docs/resources/support' },
    ],
  },
];

// Flatten for ordered navigation
export const allDocPages = sidebarSections.flatMap((s) => s.items);

export function getAdjacentPages(href: string) {
  const idx = allDocPages.findIndex((p) => p.href === href);
  return {
    prev: idx > 0 ? allDocPages[idx - 1] : null,
    next: idx < allDocPages.length - 1 ? allDocPages[idx + 1] : null,
  };
}

export const docs: DocPage[] = [
  {
    slug: 'what-is-avert',
    category: 'getting-started',
    title: 'What is Avert?',
    description: 'Learn about Avert, the social intelligence-driven crypto discovery platform.',
    content: `
## Overview

Avert is a **social intelligence-driven crypto discovery platform**. It monitors Twitter/X accounts and trading accounts in real-time, clusters their activity into actionable signals called "pills," and matches those signals to tradeable tokens — all with integrated wallet management and swap execution.

<!-- IMAGE_PLACEHOLDER: Avert dashboard overview showing the feed and pills -->

## Core Thesis

> "Pump.fun makes creating coins easier. FOMO makes trading coins easier. Avert makes FINDING coins easier."

Avert sits at the intersection of social intelligence and crypto trading. Rather than manually scrolling through hundreds of crypto Twitter accounts, Avert does the work for you — monitoring, clustering, and surfacing the narratives that matter.

## How It Works

1. **Monitor** — Avert connects to Twitter/X via real-time WebSocket, tracking tweets, deletions, edits, follow changes, and more from accounts you choose to watch.
2. **Cluster** — Using NLP and AI (Claude Haiku), Avert groups related posts across multiple accounts into "pills" — narrative clusters that show when multiple influencers are discussing the same topic.
3. **Match** — Pills are cross-referenced against newly migrated tokens (from pump.fun to Raydium/PumpSwap), surfacing tradeable opportunities linked to emerging narratives.
4. **Trade** — With integrated wallets and swap execution via Jupiter (Solana) and Uniswap V3 (EVM), you can act on signals without leaving the platform.

## Key Features

- **Real-time Social Feed** — Live Twitter feed filtered by your tracked accounts
- **Hive System** — Organize accounts into named groups for targeted intelligence
- **Pill/Signal System** — AI-validated narrative clustering across accounts
- **Integrated Trading** — Jupiter-powered swaps on Solana, Uniswap V3 on EVM
- **Autobot** — Automated trading engine with sophisticated entry/exit logic
- **Migration Tracking** — Real-time monitoring of new DEX pool creation
- **Terminal** — Full-featured token research and trading interface

## Tech Stack

Avert is built with Next.js 14, using Redis for persistence and caching, 1322.io WebSocket for social data, and Anthropic Claude Haiku for AI clustering. Authentication is handled through Privy (Phantom wallet and Gmail).
`,
  },
  {
    slug: 'creating-an-account',
    category: 'getting-started',
    title: 'Creating an Account',
    description: 'Sign up for Avert using Phantom wallet or Gmail through Privy authentication.',
    content: `
## Prerequisites

- A valid **access code** (invite-only during early access)
- Either a **Phantom wallet** or a **Gmail account**

## Sign Up Steps

1. Navigate to [avert.click](https://avert.click)
2. Click **Sign In** on the landing page
3. Enter your **access code** when prompted

<!-- IMAGE_PLACEHOLDER: Access code entry screen -->

4. Choose your authentication method:
   - **Phantom Wallet** — Connect your Phantom browser extension and sign the authentication message
   - **Gmail** — Sign in with your Google account through Privy

5. Once authenticated, Avert will automatically:
   - Create your user profile
   - Generate Solana and EVM wallets for you
   - Load default configuration settings

<!-- IMAGE_PLACEHOLDER: Successful sign-up showing the empty dashboard -->

## First-Time Setup

After signing up, you'll land on an empty dashboard. To start getting value from Avert, you'll need to:

1. **Add tracked accounts** — Import Twitter/X accounts you want to monitor
2. **Create hives** — Organize accounts into groups for targeted intelligence
3. **Fund your wallet** — Transfer SOL or ETH to your Avert wallets for trading

:::tip
Check the [Quick Start Guide](/docs/getting-started/quick-start-guide) for a step-by-step walkthrough of your first session.
:::

## Security Notes

- Your wallet private keys are encrypted with **AES-256-GCM**
- Sessions are managed via secure cookies
- You can set spending limits (daily and per-trade) in Settings
`,
  },
  {
    slug: 'quick-start-guide',
    category: 'getting-started',
    title: 'Quick Start Guide',
    description: 'Get up and running with Avert in under 10 minutes.',
    content: `
## Your First 10 Minutes with Avert

This guide walks you through setting up Avert from scratch to seeing your first actionable signals.

### Step 1: Add Tracked Accounts

After signing in, navigate to your account settings and add Twitter/X accounts to monitor.

<!-- IMAGE_PLACEHOLDER: Adding tracked accounts interface -->

1. Click **Settings** in the sidebar
2. Go to **Tracked Accounts**
3. Click **Add Account** and enter Twitter handles
4. You can bulk import accounts using the import feature

:::tip
Start with 20-50 crypto-focused accounts for best results. Quality over quantity — the pill system works best when accounts have overlapping interests.
:::

### Step 2: Create Your First Hive

Hives are groups of tracked accounts that generate their own intelligence feeds.

1. Navigate to **Hives** in the sidebar
2. Click **Create Hive**
3. Give it a name (e.g., "DeFi Alpha" or "Memecoin Degens")
4. Select accounts to include from your tracked list

<!-- IMAGE_PLACEHOLDER: Creating a new hive -->

### Step 3: Watch the Feed

Once your hive is set up, the real-time feed will start populating with posts from your tracked accounts.

- Posts appear in real-time via WebSocket connection
- Deleted tweets are flagged (a valuable signal in crypto)
- Edit history is tracked

### Step 4: Check Your Pills

After a few minutes of feed activity, Avert will start generating pills — clustered narratives from multiple accounts.

1. Look for the **Pills** section on your dashboard
2. Each pill shows a topic that multiple accounts are discussing
3. Click a pill to see the contributing posts and any matched tokens

<!-- IMAGE_PLACEHOLDER: Pills dashboard showing active narratives -->

### Step 5: Fund Your Wallet

To trade tokens directly from Avert:

1. Go to **Settings > Wallets**
2. Copy your Solana or EVM wallet address
3. Send SOL or ETH from your external wallet
4. Set spending limits for safety

### Step 6: Make Your First Trade

When you spot an opportunity through a pill or the terminal:

1. Click on the token to open the **Terminal**
2. Review the chart, holder health, and safety checks
3. Set your trade amount and click **Swap**

:::warning
Always start with small amounts while learning the platform. Crypto trading carries significant risk.
:::
`,
  },
  {
    slug: 'dashboard-and-feed',
    category: 'core-features',
    title: 'Dashboard & Feed',
    description: 'Your real-time social intelligence feed powered by Twitter/X monitoring.',
    content: `
## Overview

The Dashboard is your command center in Avert. It displays a real-time feed of posts from your tracked Twitter/X accounts, filtered and organized by your hive configuration.

<!-- IMAGE_PLACEHOLDER: Full dashboard view with feed and sidebar -->

## Real-Time Feed

Avert connects to Twitter/X via WebSocket through the 1322.io API, providing instant updates:

- **New tweets** appear immediately as they're posted
- **Deleted tweets** are flagged with a deletion indicator — often a valuable signal
- **Edited tweets** show edit history
- **Follow/unfollow changes** between tracked accounts
- **Profile changes** including name, bio, and avatar updates
- **Pinned tweet changes**

## Feed Filtering

The global feed is shared across all users but filtered based on your tracked accounts. You can further refine what you see:

- **Per-hive filters** — Each hive can have its own negative keywords
- **Toggle options** — Hide edits, follows, reposts per hive
- **Keyword matching** — Highlight posts containing specific terms

## Feed Layout

The feed displays posts in a card format with:

- Account avatar and name
- Post content with inline media
- Timestamp and engagement metrics
- Quick action buttons (open in Terminal, investigate)

:::tip
Pay special attention to deleted tweets — in crypto, deletions often indicate leaked alpha or premature announcements.
:::
`,
  },
  {
    slug: 'hives',
    category: 'core-features',
    title: 'Hives',
    description: 'Organize tracked accounts into intelligent groups for targeted signal generation.',
    content: `
## What Are Hives?

Hives are named groups of tracked Twitter/X accounts. Each hive operates as an independent intelligence unit, generating its own pills and signals based on the accounts within it.

<!-- IMAGE_PLACEHOLDER: Hive management interface showing multiple hives -->

## Why Use Hives?

Different crypto sectors have different dynamics. By organizing accounts into hives, you can:

- **Separate narratives** — DeFi alpha accounts won't pollute your memecoin signals
- **Custom filtering** — Each hive can have its own negative keywords and filter settings
- **Targeted pills** — Pills are generated per-hive, so signals stay relevant
- **Multiple strategies** — Run different trading strategies based on different hive signals

## Creating a Hive

1. Navigate to **Hives** in the sidebar
2. Click **Create Hive**
3. Enter a descriptive name
4. Select accounts from your tracked accounts list
5. Configure hive-specific settings

## Hive Settings

Each hive supports:

- **Negative keywords** — Filter out posts containing specific terms
- **Hide edits** — Don't show edited tweet notifications
- **Hide follows/unfollows** — Suppress follow change alerts
- **Hide reposts** — Remove retweet activity
- **Extra feeds** — Add supplementary data sources beyond the core hive

## Best Practices

:::tip
- Create separate hives for different sectors (DeFi, memecoins, NFTs, macro)
- Keep hives focused: 10-30 accounts per hive works best
- Use negative keywords aggressively to reduce noise
- Review and prune accounts regularly
:::

## Example Hive Configurations

**"DeFi Alpha"** — Top DeFi researchers and protocol founders
**"Memecoin Degens"** — Memecoin traders and influencers  
**"Macro Signals"** — Macro analysts and institutional voices
**"Dev Insider"** — Protocol developers and technical founders
`,
  },
  {
    slug: 'pills-and-narratives',
    category: 'core-features',
    title: 'Pills & Narratives',
    description: 'Understanding Avert\'s AI-powered narrative clustering system.',
    content: `
## The Pill System

Pills are Avert's crown jewel feature. They represent **narrative clusters** — topics that multiple tracked accounts are discussing simultaneously. When 2 or more accounts in a hive discuss the same thing, Avert detects the overlap and creates a pill.

<!-- IMAGE_PLACEHOLDER: Pill detail view showing clustered posts and matched tokens -->

## How Pills Are Generated

1. **Entity Extraction** — Avert extracts tickers, hashtags, mentions, and URLs from each post
2. **Story Clustering** — Posts are grouped by stemmed word similarity (≥65% overlap threshold) and entity overlap
3. **AI Validation** — Claude Haiku validates clusters, splitting or removing false groupings
4. **Headline Generation** — Each validated pill gets a news-style headline label
5. **Token Matching** — Pills are cross-referenced against newly migrated tokens by symbol/name overlap

## Reading a Pill

Each pill displays:

- **Headline** — AI-generated summary of the narrative
- **Account count** — How many tracked accounts are discussing it
- **Contributing posts** — The original posts that formed the cluster
- **Matched tokens** — Any newly migrated tokens that match the narrative
- **Token data** — Price, volume, market cap, and liquidity for matched tokens
- **Confidence score** — How strong the signal is

## Signal Strength

A pill's signal strength increases with:

- More accounts discussing the same topic
- Higher entity overlap (same tickers, URLs, or mentions)
- Narrative backing from tracked accounts with strong track records
- Token match with healthy holder distribution

:::warning
Token matching is keyword-based, which can produce false positives. Always verify token matches independently before trading.
:::

## Investigating a Pill

Click **Investigate** on any pill to run a web search for additional context. This pulls results from DuckDuckGo to help you assess the narrative's validity.

## Caching

- Pills are cached for **5 minutes** in Redis
- The trending scanner runs every **90 seconds**
- AI-generated labels are cached for **4 hours**
`,
  },
  {
    slug: 'attention-tracking',
    category: 'core-features',
    title: 'Attention Tracking',
    description: 'Monitor where crypto attention is flowing across your tracked accounts.',
    content: `
## What Is Attention Tracking?

Attention tracking in Avert refers to monitoring the collective focus of your tracked accounts. By analyzing what multiple accounts are discussing, Avert identifies where attention is concentrating — often a leading indicator of price movement in crypto.

<!-- IMAGE_PLACEHOLDER: Attention tracking visualization -->

## How It Works

Avert tracks several types of attention signals:

### Post Volume
When multiple accounts suddenly start posting about the same topic, it indicates rising attention. The pill system captures this automatically.

### Deleted Tweets
Deleted tweets often indicate leaked alpha. Avert preserves deleted tweets in your feed, allowing you to catch information that was quickly removed.

### Follow Changes
When tracked accounts follow new accounts or each other, it can signal emerging relationships or upcoming collaborations.

### Profile Changes
Bio updates, name changes, and avatar swaps from key accounts can signal upcoming launches or pivots.

## FOMO Account Tracking

In addition to Twitter/X accounts, Avert can track FOMO trading accounts. These show real-time trading activity from tracked wallets, adding another dimension to attention analysis.

## Using Attention Data

:::tip
- Look for convergence: when 3+ accounts from different hives discuss the same thing
- Watch for deleted tweets from normally careful accounts
- Monitor follow changes between project founders
- Check if attention is growing or fading on specific narratives
:::
`,
  },
  {
    slug: 'trending-and-discovery',
    category: 'core-features',
    title: 'Trending & Discovery',
    description: 'Discover trending narratives and tokens across the entire Avert platform.',
    content: `
## Trending Scanner

The Trending Scanner is a platform-wide intelligence system that runs in the background, scanning all users' hives to identify the most prominent narratives across Avert.

<!-- IMAGE_PLACEHOLDER: Trending page showing top narratives and tokens -->

## How Trending Works

1. **Background scanning** — Every 90 seconds, Avert scans all active hives
2. **Cross-user aggregation** — Pills are generated across the entire platform
3. **Token subscription** — Recommended tokens from trending pills are automatically subscribed to Birdeye WebSocket for live price tracking
4. **Redis caching** — Results are cached for performance

## Migration Tracking

A key component of discovery is **migration tracking**. Avert monitors Solana DEX program logs via Helius WebSocket for new pool creation events on:

- **Raydium**
- **PumpSwap**
- **Meteora**

When a token migrates from pump.fun to a DEX, Avert:

1. Detects the pool creation event
2. Enriches the token data via DexScreener
3. Analyzes holder health and distribution
4. Runs scam detection checks
5. Maintains a rolling store of ~200 newest migrated tokens

## Token Recommendation

When a pill's narrative matches a recently migrated token, Avert generates a **token recommendation**:

- Confidence scoring based on match quality
- Price, volume, market cap, and liquidity data
- Holder health analysis
- Top-10% holder concentration check

:::tip
The best opportunities often come from pills with strong multi-account convergence that match newly migrated tokens with healthy holder distributions.
:::
`,
  },
  {
    slug: 'wallet-management',
    category: 'trading',
    title: 'Wallet Management',
    description: 'Create, import, and manage your Solana and EVM wallets within Avert.',
    content: `
## Overview

Avert includes built-in wallet management for both Solana and EVM chains. Wallets are created automatically on first sign-up, and you can create or import additional wallets as needed.

<!-- IMAGE_PLACEHOLDER: Wallet management interface -->

## Wallet Types

### Solana Wallets
- Used for trading on Raydium, PumpSwap, and other Solana DEXs
- Funded with SOL
- Support Jupiter-powered swaps

### EVM Wallets
- Used for trading on Uniswap V3 (Robinhood Chain, Ethereum, Base)
- Funded with ETH or native chain token
- Support Uniswap V3 swaps

## Creating Wallets

1. Navigate to **Settings > Wallets**
2. Select the chain (Solana or EVM)
3. Click **Create Wallet**
4. Your new wallet appears with its address

## Importing Wallets

You can import existing wallets by providing the private key:

1. Go to **Settings > Wallets**
2. Click **Import Wallet**
3. Paste your private key
4. The wallet is encrypted and stored securely

## Exporting Wallets

To export a wallet's private key:

1. Navigate to the wallet in Settings
2. Click the export icon
3. Confirm the action
4. Copy the decrypted private key

:::warning
Never share your private keys. Avert encrypts keys with AES-256-GCM, but once exported, security is your responsibility.
:::

## Spending Limits

For safety, you can set:

- **Daily spending limit** — Maximum total value of trades per day
- **Per-trade limit** — Maximum value of a single trade

## Multi-Wallet Support

You can maintain multiple wallets per chain and select which wallet is active for trading. This is useful for:

- Separating trading strategies
- Managing risk across different portfolios
- Testing with smaller amounts
`,
  },
  {
    slug: 'swapping-tokens',
    category: 'trading',
    title: 'Swapping Tokens',
    description: 'Execute token swaps directly within Avert using Jupiter and Uniswap V3.',
    content: `
## Overview

Avert integrates swap execution directly into the platform, so you can act on signals without leaving the app.

<!-- IMAGE_PLACEHOLDER: Swap interface in the terminal -->

## Solana Swaps (Jupiter)

Avert uses Jupiter for all Solana swaps:

- **Buy currencies** — SOL or USDC
- **Preset amounts** — Quick-select common trade sizes
- **Priority fees** — Set transaction priority for faster execution
- **Platform fee** — 0.8% per trade (65% buyback / 35% treasury split)

### How to Swap on Solana

1. Open the **Terminal** for the token you want to trade
2. Select your active Solana wallet
3. Choose buy or sell
4. Enter the amount or select a preset
5. Review the quote and click **Swap**

## EVM Swaps (Uniswap V3)

For EVM-compatible chains, Avert uses Uniswap V3:

- **Supported chains** — Robinhood Chain (primary), with Ethereum and Base planned
- **Quote + swap** — Get a quote before confirming
- **Fee collection** — Platform fee applied to trades

### How to Swap on EVM

1. Open the **Terminal** for the token
2. Select your active EVM wallet
3. Ensure you have sufficient ETH for gas
4. Enter amount and confirm the swap

:::tip
Always check slippage settings before swapping, especially for low-liquidity tokens. The default slippage may not be sufficient for volatile memecoins.
:::

## Trade History

All trades are recorded and viewable in your portfolio. You can track:

- Entry and exit prices
- P&L per trade
- Gas fees paid
- Platform fees
`,
  },
  {
    slug: 'autobot',
    category: 'trading',
    title: 'Autobot',
    description: 'Automated trading engine with sophisticated entry and exit strategies.',
    content: `
## What Is Autobot?

Autobot is Avert's automated trading engine. It monitors newly migrated tokens, applies your configured filters, and executes trades automatically based on predefined strategies.

<!-- IMAGE_PLACEHOLDER: Autobot configuration interface -->

## How Autobot Works

1. **Token Scanning** — Autobot continuously monitors migrated tokens from the trending scanner
2. **Filter Application** — Each token is checked against your configured filters
3. **Entry Execution** — Qualifying tokens are bought automatically
4. **Position Management** — Active positions are managed with take-profit and stop-loss logic
5. **Exit Execution** — Positions are closed based on your exit strategy

## Configuration

### Entry Filters

- **Holder count** — Minimum number of holders required
- **Top 10% concentration** — Maximum percentage held by top 10% of holders
- **Liquidity** — Minimum liquidity pool size
- **Volume** — Minimum trading volume
- **Market cap** — Market cap range filter

### Slots

Autobot supports up to **3 concurrent trading slots** per user. Each slot represents one active position.

### Exit Strategies

#### DCA Take-Profit Tiers
Set multiple take-profit levels to scale out of positions gradually:
- Tier 1: Sell 25% at 2x
- Tier 2: Sell 25% at 3x
- Tier 3: Sell remaining at 5x

#### Dynamic Stop-Loss
The stop-loss ratchets up as the price increases, protecting profits while giving room for upside.

#### Trailing Stop
Follows the price up and triggers when price drops a configured percentage from its peak.

#### Momentum Death Detection
Autobot monitors trading momentum and exits positions when buy-side momentum disappears.

#### Narrative-Backed Trades
Trades that are backed by pills (narrative signals) receive different take-profit tiers, reflecting higher conviction.

:::warning
Autobot is fully functional on Solana. EVM support is documented but not fully implemented. Always start with small amounts.
:::

## Monitoring Autobot

Track Autobot's activity through:
- Active positions display
- Trade history log
- P&L tracking per slot
`,
  },
  {
    slug: 'portfolio-tracking',
    category: 'trading',
    title: 'Portfolio Tracking',
    description: 'Monitor your positions, P&L, and trading history across all wallets.',
    content: `
## Overview

Avert provides portfolio tracking across all your connected wallets, giving you a unified view of your positions and performance.

<!-- IMAGE_PLACEHOLDER: Portfolio overview showing positions and P&L -->

## Portfolio Features

### Position Tracking
- View all active token positions across wallets
- Real-time price updates via Birdeye WebSocket
- Unrealized P&L calculations

### Trade History
- Complete log of all executed trades
- Entry and exit prices
- Gas and platform fees
- Net P&L per trade

### Portfolio Snapshots
- Periodic snapshots of portfolio value
- Historical performance tracking
- Compare performance across time periods

## Viewing Your Portfolio

1. Navigate to the **Portfolio** section
2. Select the time period to view
3. Toggle between wallets or view aggregated data

:::tip
Use portfolio tracking to identify which hives and pills are generating the most profitable signals. This feedback loop helps you refine your tracked accounts and hive configurations over time.
:::
`,
  },
  {
    slug: 'solana',
    category: 'supported-chains',
    title: 'Solana',
    description: 'Avert\'s primary chain with full trading and intelligence support.',
    content: `
## Solana on Avert

Solana is Avert's **primary and most fully supported chain**. All core features work seamlessly on Solana.

<!-- IMAGE_PLACEHOLDER: Solana trading interface -->

## Supported Features

| Feature | Status |
|---------|--------|
| Wallet creation/import | ✅ Full |
| Jupiter swaps | ✅ Full |
| Migration tracking | ✅ Full |
| Token recommendations | ✅ Full |
| Autobot | ✅ Full |
| Live price tracking | ✅ Full |
| Holder health analysis | ✅ Full |

## DEX Support

Avert monitors and supports trading on:

- **Raydium** — Primary Solana DEX
- **PumpSwap** — Pump.fun's native DEX
- **Meteora** — Pool creation monitoring

## RPC & Infrastructure

- **Helius RPC** — High-performance Solana RPC for transaction execution
- **Helius WebSocket** — Real-time monitoring of DEX program logs for migration detection
- **Birdeye WebSocket** — Live token price streaming
- **DexScreener** — Token data enrichment

## Trading Details

- **Swap Engine** — Jupiter aggregator
- **Buy Currencies** — SOL, USDC
- **Platform Fee** — 0.8% per trade
- **Priority Fees** — Configurable for transaction speed

:::tip
For the best experience with Avert, Solana is the recommended chain. It has the most complete feature set and the fastest execution.
:::
`,
  },
  {
    slug: 'ethereum',
    category: 'supported-chains',
    title: 'Ethereum',
    description: 'EVM wallet support and planned Uniswap V3 integration on Ethereum.',
    content: `
## Ethereum on Avert

Ethereum support in Avert currently focuses on wallet management, with trading features planned for future releases.

<!-- IMAGE_PLACEHOLDER: Ethereum wallet in Avert -->

## Current Support

| Feature | Status |
|---------|--------|
| Wallet creation/import | ✅ Full |
| Wallet export | ✅ Full |
| Balance checking | ✅ Full |
| Uniswap V3 swaps | 🔜 Planned |
| Migration tracking | 🔜 Planned |

## Wallet Management

You can create and manage Ethereum wallets within Avert:

1. Navigate to **Settings > Wallets**
2. Select **EVM** as the chain type
3. Create or import a wallet
4. Use the wallet address to receive ETH

:::info
Full Ethereum trading support via Uniswap V3 is on the roadmap. Currently, the EVM trading infrastructure is primarily built for Robinhood Chain.
:::
`,
  },
  {
    slug: 'base',
    category: 'supported-chains',
    title: 'Base',
    description: 'Base chain wallet support and future trading capabilities.',
    content: `
## Base on Avert

Base is an EVM-compatible L2 blockchain with growing support in Avert.

<!-- IMAGE_PLACEHOLDER: Base chain support -->

## Current Support

| Feature | Status |
|---------|--------|
| Wallet creation/import | ✅ Full |
| Wallet export | ✅ Full |
| Balance checking | ✅ Full |
| Trading | 🔜 Planned |

## About Base

Base is Coinbase's Layer 2 blockchain built on the OP Stack. It offers:

- Low transaction fees
- Fast confirmation times
- Growing DeFi ecosystem
- Strong memecoin activity

:::info
Base trading support is planned for a future update. Your EVM wallets in Avert are compatible with Base — you can use the same address across EVM chains.
:::
`,
  },
  {
    slug: 'robinhood-chain',
    category: 'supported-chains',
    title: 'Robinhood Chain',
    description: 'EVM trading support on Robinhood Chain via Uniswap V3.',
    content: `
## Robinhood Chain on Avert

Robinhood Chain is the first EVM chain with active trading support in Avert, using Uniswap V3 for swap execution.

<!-- IMAGE_PLACEHOLDER: Robinhood Chain trading in terminal -->

## Supported Features

| Feature | Status |
|---------|--------|
| Wallet creation/import | ✅ Full |
| Uniswap V3 swaps | ✅ Partial |
| Token research | ✅ Full |
| Terminal support | ✅ Full |

## Trading on Robinhood Chain

Avert supports buying and selling tokens on Robinhood Chain through Uniswap V3:

1. Open the **Terminal** for a Robinhood Chain token
2. Select your EVM wallet
3. Ensure sufficient gas balance
4. Execute your swap

## Technical Details

- **DEX** — Uniswap V3
- **Quote + Swap** — Full quote system before execution
- **Fee collection** — Platform fees applied to trades

:::warning
EVM trading on Robinhood Chain is functional but still being refined. Some features like the fee wallet configuration are still being finalized.
:::
`,
  },
  {
    slug: 'using-the-terminal',
    category: 'terminal',
    title: 'Using the Terminal',
    description: 'The all-in-one token research and trading interface.',
    content: `
## Overview

The Terminal is Avert's comprehensive token analysis and trading interface. It combines charting, trading, social signals, and holder analysis in one view.

<!-- IMAGE_PLACEHOLDER: Full terminal view with chart, swap panel, and feed -->

## Terminal Components

### Token Chart
- TradingView-based charting with custom overlays
- Multiple timeframes
- Price and volume data

### Swap Panel
- Quick buy/sell interface
- Preset trade amounts
- Slippage configuration
- Real-time quotes

### Feed Sidebar
- Filtered social feed relevant to the current token
- Posts mentioning the token's ticker or name
- Related pill signals

### Recommendations
- Other tokens related to the current narrative
- Confidence scores for each recommendation

### Holder Health
- Top holder distribution
- Whale concentration analysis
- Holder count trends

### Safety Checks
- Scam detection indicators
- Liquidity lock status
- Contract verification status

## Using the Terminal

1. **Navigate** — Click on any token from the feed, pills, or search
2. **Research** — Review the chart, holder health, and safety indicators
3. **Decide** — Check recommendations and social signals
4. **Trade** — Use the swap panel to execute

:::tip
The Terminal supports both Solana and Robinhood Chain tokens. The chain is automatically detected based on the token's contract address.
:::
`,
  },
  {
    slug: 'token-research',
    category: 'terminal',
    title: 'Token Research',
    description: 'Research tokens using Avert\'s integrated tools and data sources.',
    content: `
## Research Tools

Avert provides several tools for researching tokens before trading.

<!-- IMAGE_PLACEHOLDER: Token research data display -->

## DexScreener Integration

Avert enriches token data via DexScreener, providing:

- Current price and 24h change
- Trading volume
- Market capitalization
- Liquidity pool size
- Price charts

## Holder Health Analysis

For newly migrated tokens, Avert analyzes:

- **Total holder count** — More holders generally indicates broader distribution
- **Top 10% concentration** — What percentage of supply the top holders control
- **Scam indicators** — Patterns associated with rug pulls
- **Holder growth trends** — Whether the holder base is growing or shrinking

## Investigate Feature

The **Investigate** button on any pill or token runs a web search to gather additional context:

1. Click **Investigate** on a pill or token
2. DuckDuckGo search results appear inline
3. Review snippets for relevant news or context

:::tip
Use the investigate feature to verify pill narratives before trading. Cross-reference social signals with actual news and project developments.
:::

## Migration Data

For tokens that migrated from pump.fun:

- Migration timestamp
- Initial liquidity
- Launch price vs. current price
- Pool creation details
`,
  },
  {
    slug: 'appearance-and-themes',
    category: 'settings',
    title: 'Appearance & Themes',
    description: 'Customize Avert\'s visual appearance with themes and layout options.',
    content: `
## Theme Options

Avert supports multiple dark themes to suit your preference:

<!-- IMAGE_PLACEHOLDER: Theme selection interface -->

### Available Themes
- **Dark** — Default dark theme with deep navy background
- **Midnight** — Deeper, true-dark variant
- **AMOLED** — Pure black background for OLED displays

## Layout Customization

### Font Selection
Choose from available font options in Settings.

### Card Width
Adjust the width of feed cards:
- **Compact** — Narrower cards, more content visible
- **Default** — Standard card width
- **Wide** — Expanded cards with more detail

### Compact Mode
Toggle compact mode to reduce spacing and show more content on screen.

## Applying Changes

1. Navigate to **Settings > Appearance**
2. Select your preferred theme
3. Adjust font and layout options
4. Changes apply immediately

:::tip
The AMOLED theme is recommended if you use Avert on an OLED display — it provides true black backgrounds that save battery and reduce eye strain.
:::
`,
  },
  {
    slug: 'keywords-and-alerts',
    category: 'settings',
    title: 'Keywords & Alerts',
    description: 'Configure keyword highlighting and notification alerts.',
    content: `
## Keyword Matching

Set up keywords to highlight posts that mention specific terms across your feed.

<!-- IMAGE_PLACEHOLDER: Keyword configuration interface -->

### Setting Up Keywords

1. Go to **Settings > Keywords**
2. Add keywords you want to track (e.g., "airdrop", "migration", "partnership")
3. Posts containing your keywords will be highlighted in the feed

### Per-Hive Negative Keywords

Each hive can have its own negative keyword list to filter out noise:

1. Open the hive settings
2. Navigate to **Negative Keywords**
3. Add terms to exclude (e.g., "giveaway", "follow me", "RT to win")

## Notification Settings

### Desktop Notifications
Enable browser notifications for important events:

- **New account post** — When any tracked account posts
- **Keyword match** — When a post matches your keywords
- **Deleted tweet** — When a tracked account deletes a tweet
- **Sound alerts** — Play a sound with notifications

### Configuring Notifications

1. Go to **Settings > Notifications**
2. Toggle individual notification types
3. Allow browser notifications when prompted

:::tip
Set up keyword alerts for specific tickers you're watching. Combined with pill notifications, this creates a powerful early-warning system for emerging narratives.
:::
`,
  },
  {
    slug: 'account-settings',
    category: 'settings',
    title: 'Account Settings',
    description: 'Manage your profile, security, and account preferences.',
    content: `
## Profile Settings

### Display Name
Set your display name visible across the platform.

### Username
Your unique identifier on Avert.

<!-- IMAGE_PLACEHOLDER: Account settings page -->

## Security

### Spending Limits
Protect yourself from impulsive trading:

- **Daily limit** — Maximum total trade value per day
- **Per-trade limit** — Maximum single trade value

### Wallet Encryption
All wallet private keys are encrypted with AES-256-GCM. Keys are only decrypted when needed for transaction signing.

### Session Management
- Sessions are managed via secure cookies
- You can sign out from all devices in Settings

## Terminal Settings

Configure the Terminal behavior:

- **Minimum accounts for signals** — How many accounts must discuss a topic for it to appear as a signal
- **Age filter** — Maximum age of signals to display
- **Market cap/volume range** — Filter tokens by these metrics
- **Enabled hives** — Which hives contribute to Terminal signals
- **Feed side** — Position the feed on left or right

## Custom AI Prompt

Advanced users can customize the AI summary prompt used for pill generation:

1. Go to **Settings > Advanced**
2. Edit the **Custom AI Prompt** field
3. This modifies how Claude Haiku processes and labels your pills

:::warning
Modifying the AI prompt can affect pill quality. The default prompt is optimized for crypto narrative detection.
:::
`,
  },
  {
    slug: 'faq',
    category: 'resources',
    title: 'FAQ',
    description: 'Frequently asked questions about Avert.',
    content: `
## General

### What is Avert?
Avert is a social intelligence-driven crypto discovery platform that monitors Twitter/X accounts, clusters their activity into actionable signals ("pills"), and matches those signals to tradeable tokens.

### How much does Avert cost?
Avert charges a **0.8% platform fee** on each trade executed through the platform. There is no subscription fee.

### Do I need an invite code?
Yes, Avert is currently in early access and requires an access code to sign up.

### Which chains does Avert support?
Avert primarily supports **Solana** with full trading capabilities. **Robinhood Chain** has partial EVM trading support. **Ethereum** and **Base** have wallet support with trading planned.

## Trading

### What is the trading fee?
0.8% per trade on Solana (via Jupiter). The fee is split 65% buyback / 35% treasury.

### Can I use my existing wallets?
Yes, you can import existing wallets by providing the private key. Keys are encrypted with AES-256-GCM.

### How does Autobot work?
Autobot automatically trades newly migrated tokens that pass your configured filters. It supports DCA take-profit tiers, dynamic stop-loss, trailing stops, and momentum death detection.

### Is my money safe?
Avert encrypts wallet private keys and supports spending limits. However, as with all crypto trading, there is inherent risk. Never trade more than you can afford to lose.

## Intelligence

### What are pills?
Pills are narrative clusters — when 2+ tracked accounts discuss the same topic, Avert groups their posts into a "pill" with an AI-generated headline and matched tokens.

### How often are pills updated?
The trending scanner runs every 90 seconds. Pills are cached for 5 minutes. AI labels are cached for 4 hours.

### Can I track any Twitter account?
Yes, you can add any public Twitter/X account to your tracked accounts list. The platform monitors them via the 1322.io API.

### What is a hive?
A hive is a named group of tracked accounts that generates its own independent intelligence feed and pills.
`,
  },
  {
    slug: 'troubleshooting',
    category: 'resources',
    title: 'Troubleshooting',
    description: 'Common issues and how to resolve them.',
    content: `
## Common Issues

### Feed Not Loading

**Symptoms:** The dashboard shows no posts or a loading spinner.

**Solutions:**
1. Check your internet connection
2. Ensure you have tracked accounts added
3. Verify at least one hive is configured
4. Try refreshing the page
5. Clear browser cache and cookies

### No Pills Appearing

**Symptoms:** The feed is active but no pills are generating.

**Solutions:**
1. Ensure you have at least 2+ accounts in a hive that might discuss overlapping topics
2. Wait 2-5 minutes for the scanner to process
3. Check if negative keywords are filtering out relevant content
4. Add more accounts to increase overlap potential

### Swap Failed

**Symptoms:** A trade attempt shows an error.

**Solutions:**
1. Check wallet balance — ensure sufficient funds + gas
2. Increase slippage tolerance for volatile tokens
3. Try a smaller trade amount
4. Check if the token's liquidity pool is sufficient
5. For Solana: increase priority fee for congested periods

### Wallet Not Showing Balance

**Symptoms:** Wallet shows 0 balance despite having funds.

**Solutions:**
1. Ensure funds were sent to the correct address and chain
2. Wait for transaction confirmation
3. Refresh the wallet view
4. Check the blockchain explorer to verify the transaction

### Autobot Not Trading

**Symptoms:** Autobot is enabled but not executing trades.

**Solutions:**
1. Verify your filters aren't too restrictive
2. Check that all 3 slots aren't already occupied
3. Ensure your wallet has sufficient funds
4. Review spending limits — daily limit may be reached

## Getting More Help

If none of the above solutions work, visit the [Support](/docs/resources/support) page to contact the team.
`,
  },
  {
    slug: 'support',
    category: 'resources',
    title: 'Support',
    description: 'Get help from the Avert team.',
    content: `
## Contact Support

If you need help with Avert, there are several ways to reach the team.

<!-- IMAGE_PLACEHOLDER: Support interface -->

## In-App Support

Avert includes a built-in support ticket system:

1. Click the **Support** button in the sidebar or settings
2. Describe your issue in detail
3. Submit the ticket
4. AI-powered replies may provide immediate assistance
5. Complex issues are escalated to the team

## Community

### Twitter/X
Follow [@AvertClick](https://x.com/AvertClick) for updates and announcements.

### Telegram
Join the Avert community on Telegram for peer support and discussions.

## Reporting Bugs

When reporting a bug, please include:

1. **What you expected** — The behavior you anticipated
2. **What happened** — The actual behavior or error
3. **Steps to reproduce** — How to trigger the issue
4. **Browser and OS** — Your technical environment
5. **Screenshots** — Visual evidence of the problem

:::tip
The more detail you provide in bug reports, the faster the team can identify and fix the issue.
:::

## Feature Requests

Have an idea for Avert? Share it through the support system or community channels. The team actively reviews user feedback for roadmap planning.
`,
  },
];

export function getDoc(category: string, slug: string): DocPage | undefined {
  return docs.find((d) => d.category === category && d.slug === slug);
}

export function getDocByHref(href: string): DocPage | undefined {
  const parts = href.replace('/docs/', '').replace(/\/$/, '').split('/');
  if (parts.length === 2) return getDoc(parts[0], parts[1]);
  return undefined;
}

// Extract headings from content for TOC
export function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  const regex = /^(#{2,3})\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[2].replace(/\*\*/g, '');
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    headings.push({ id, text, level: match[1].length });
  }
  return headings;
}

// Search index
export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  category: string;
  content: string;
}

export function buildSearchIndex(): SearchEntry[] {
  return docs.map((d) => ({
    title: d.title,
    description: d.description,
    href: `/docs/${d.category}/${d.slug}`,
    category: d.category,
    content: d.content.replace(/[#*`\-\[\]()>|]/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
}

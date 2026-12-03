---
layout: article
title: "ResFinance: AI-Powered Intelligent Finance Built on ResilientDB"
author: "Shaik Haseeb Ur Rahman, Anish Kataria"
tags: ResFinance ResilientDB ResWallet ResContract SmartContracts MSPCIFormer PersonalFinance BillSplitting CryptoAnalytics
aside:
  toc: true
article_header:
  type: overlay
  theme: dark
  background_color: "#0b1324"
  background_image:
    gradient: "linear-gradient(135deg, rgba(8, 22, 43, .92), rgba(17, 94, 89, .65))"
    src: /assets/images/ResFinance/resfinance-overview.png
---

AI-powered finance platform built on ResilientDB, integrating ResWallet and ResContract for personal finance management, secure bill splitting, and ML-driven cryptocurrency investment insights.

## The Story Behind ResFinance

Keeping track of our money sounds simple until everyday life gets involved. There is rent to plan for, a grocery bill to split, a subscription we forgot about, and the question of how much we can actually save at the end of the month. We found ourselves moving between spreadsheets, expense trackers, messages, and market charts just to understand one financial picture. Knowing our balance was only part of the problem; we also wanted to understand what we owed, what others owed us, and which decisions that balance could realistically support. We created **ResFinance** to bring those pieces together: personal finance, shared expenses, and research-driven crypto insights, supported by verifiable records and explicit user approval.

## The Challenges We Set Out to Solve

Our motivation came from five gaps we wanted to address in a connected financial workflow:

1. **Fragmented financial management.** Income, budgets, shared expenses, and investment research often live in separate tools. Moving numbers between them makes it harder to maintain a consistent picture of available savings.
2. **Limited visibility into record history.** A balance alone does not explain how it was calculated. We wanted a history of changes, identifiable source records, and financial views that could be rebuilt and checked.
3. **Weak ownership of sensitive actions.** Logging in and approving an obligation should be deliberate decisions. We wanted users to control a cryptographic identity and see exactly what they were authorizing.
4. **Uncertainty around shared settlements.** A split is more than dividing a total: participants must agree on their shares, partial settlements must reconcile, and both sides need consistent outstanding balances.
5. **Financial insights disconnected from affordability and risk.** A price forecast is less useful when it ignores a user's savings, liquidity needs, or the model's own error. We wanted analysis that exposes these assumptions instead of hiding them.

## From Financial Challenges to an Integrated Solution

With these problems in mind, we designed **ResFinance** as an integrated financial platform built on four complementary technologies: **Apache ResilientDB, ResWallet, ResContract, and MSPCIFormer**. Together, these technologies enable users to manage their personal finances, create shared expenses, approve and settle obligations, and leverage their available savings to explore cryptocurrency investment scenarios.

Each technology serves a distinct purpose within the platform: **ResilientDB** provides a persistent and verifiable storage layer for financial and research records; **ResWallet** enables secure blockchain-based identity and cryptographic authorization; **ResContract** enforces shared expense obligations and settlement rules through smart contracts; and our **MSPCIFormer** adaptation generates 7-day cryptocurrency forecasts to support risk-aware investment insights. A unified user interface brings these capabilities together, while a **FastAPI** backend orchestrates interactions, validates requests, and maintains consistency across the system.

![*Figure 1: The ResFinance technology ecosystem, illustrating how Apache ResilientDB, ResWallet, ResContract, and MSPCIFormer collectively power a unified, blockchain-enabled, and AI-driven financial platform.*](./assets/images/ResFinance/ResFinance-Ecosystem.png)

## ResFinance: AI-Powered Intelligent Finance Built on ResilientDB

**ResFinance is an AI-powered finance platform built on ResilientDB, integrating ResWallet, a custom-built blockchain identity wallet, and ResContract-powered smart contracts to enable personal finance management, secure bill splitting, and ML-driven cryptocurrency investment insights.**

At the core of ResFinance are three interconnected dashboards: **Personal Finance, Friends & Groups (Bill Splitting), and Crypto Intelligence**, each addressing a distinct aspect of financial management while contributing to a unified financial workflow. The **Personal Finance** dashboard enables users to track income and expenses, manage budgets, schedule recurring transactions, and monitor their actual, projected, and available savings. It also incorporates **Smart Savings Insights**, which provides personalized explanations of financial activity and savings. The **Friends & Groups** dashboard extends this experience to collaborative financial management, allowing users to create groups, split shared expenses, approve obligations, and reconcile partial or complete settlements through **ResContract** smart contracts. Confirmed group obligations are reflected as receivables or payables within Personal Finance, ensuring that outstanding balances are incorporated into savings calculations. Building upon this financial foundation, the **Crypto Intelligence** dashboard combines the user's available savings, preferred risk profile, and seven-day cryptocurrency forecasts generated by our **MSPCIFormer** adaptation to construct risk-aware portfolio allocations across **Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and USD cash**.

From an architectural standpoint, ResFinance is built using **React, TypeScript, and Vite** for the frontend, supported by a **FastAPI** backend organized as a modular monolith with dedicated domain, application, and infrastructure layers. **Apache ResilientDB** serves as the underlying distributed ledger, preserving encrypted financial records through an append-only, event-driven persistence model. **ResWallet** establishes user identity and enables cryptographic authentication and explicit authorization, while **ResContract** governs shared expense obligations and settlement state transitions. The **MSPCIFormer** forecasting model complements this blockchain infrastructure by providing research-driven cryptocurrency forecasts that inform risk-aware portfolio optimization.

![*Figure 2: The ResFinance landing page, showcasing ResWallet-based authentication and three integrated financial dashboards: Personal Finance, Friends & Groups, and Crypto Intelligence, powered by Apache ResilientDB.*](./assets/images/ResFinance/ResFinance-Landing-Page.png)

***Financial Precision and Operational Boundaries:** Financial accuracy and data consistency are fundamental considerations throughout the implementation of ResFinance. All USD amounts are represented internally as integer cents, while cryptocurrency prices, returns, and portfolio allocation weights are exchanged across API boundaries as validated decimal strings. Numerical model fitting and portfolio optimization are performed in memory, with final monetary allocations reconciled to exact cents, ensuring financial precision while supporting the numerical computations required for machine learning and investment analysis. Shared expense settlements operate using internal credits with no monetary value, while cryptocurrency portfolio allocations are presented as hypothetical investment scenarios for informational purposes. The platform does not facilitate fiat or cryptocurrency transfers, hold exchange assets, or execute trades. Within these operational boundaries, ResFinance demonstrates how **distributed ledger technology, cryptographic identity, smart contracts, and machine learning** can work together to deliver a connected, verifiable, and intelligent financial management experience.*

### System Architecture and End-to-End Workflow

![ResFinance system architecture illustrating the frontend, wallet signing boundary, backend application layers, blockchain infrastructure, research pipelines, and end-to-end financial workflow.](./assets/images/ResFinance/resfinance-architecture.png)

The browser uses a typed REST client based on the checked OpenAPI contract. FastAPI authenticates the wallet session, validates input, checks authorization and expected resource versions, and invokes the appropriate application service. Those services load event streams and rebuild domain projections, such as the user's Finance account or a group's obligations. Sensitive event payloads are encrypted before persistence.

For contract-affecting actions, the client first obtains an explicitly approved signed intent from ResWallet. FastAPI verifies that intent before calling the private ResContract gateway. Contract confirmation and receipt verification precede the corresponding Finance changes. Research follows a separate path: completed market observations and trained artifacts live in ResilientDB, while the forecast API restores a verified checkpoint and runs inference when newer eligible observations are available.

For example, a shared dinner starts as an expense in Friends & Groups. The payer signs the proposed split, each debtor approves or rejects their obligation, and approved shares appear in both participants' Finance views. A debtor can then sign a partial or full internal-credit settlement. The confirmed receipt reduces the remaining payable and receivable. When a user opens Crypto Intelligence, the selected month's recalculated available savings becomes the default scenario capital. That last step is analysis only; it does not change the Finance ledger.

### ResilientDB: a common persistent foundation

<p>
  <a href="https://resilientdb.apache.org/"><img src="./assets/images/ResFinance/resilientdb-logo.png" alt="Apache ResilientDB logo" width="410"></a>
</p>
<p>
  <a href="https://expolab.org/"><img src="./assets/images/ResFinance/expolab-logo.png" alt="Exploratory Systems Lab logo" width="340" style="background: #0b1324; padding: 16px; border-radius: 12px;"></a>
</p>

[Apache ResilientDB](https://resilientdb.apache.org/) is a distributed-ledger platform developed from research in fault-tolerant consensus and distributed transaction processing, with roots in the [Exploratory Systems Lab at UC Davis](https://expolab.org/). It provides the replicated execution and storage foundation on which applications can build auditable records. The [Apache source repository](https://github.com/apache/incubator-resilientdb) and [Beacon documentation](https://beacon.expolab.org/docs/resilientdb) describe the wider ecosystem.

In ResFinance, ResilientDB is the **only persistent application and research database**. It stores authentication challenge and refresh-token hashes, revocation and nonce-use markers, Finance and Groups events, risk-profile events, market observations, research manifests, and encrypted model artifacts. We do not maintain a second persistent cache or a separate analytics database.

Our local KV topology consists of four replicas and a private client proxy, with LevelDB-backed durable volumes. We pinned the upstream source to commit [`4de5cb43686276ace4307f44839a1de920ab524a`](https://github.com/apache/incubator-resilientdb/commit/4de5cb43686276ace4307f44839a1de920ab524a) and built a narrow native-CLI adapter around its tested operations. This is the path used by the application, rather than a browser-to-GraphQL connection.

The event design makes the database useful beyond storing a final balance. An event contains its schema and aggregate versions, UTC timestamp, pseudonymous identifiers, payload hash, source references, and an optional contract receipt. Sensitive payloads use AES-256-GCM; the event metadata is authenticated as additional data. A correction appends a compensating event rather than overwriting the original history. A reducer can replay the stream to recover the current financial view.

Writes also carry idempotency keys. Repeating the same command returns its original result; reusing that key for different content produces a conflict. Expected-version checks reject stale commands. This protects the application from ordinary retries and conflicting edits, while retaining the evidence used to calculate the displayed projection.

For research, we use content-addressed storage. Large artifacts are compressed, encrypted, divided into 256 KiB logical chunks and 48 KiB CLI-safe transport segments, and verified by segment, chunk, and full-content hashes on restoration. Public provider observations retain source, retrieval, availability, response-hash, and terms metadata. The complete trained bundle stays in ResilientDB; Git stores source, configuration, and bounded evidence.

### ResWallet: identity, key isolation, and explicit approval

<p>
  <a href="https://github.com/haseebshaik00/ResFinance/tree/main/reswallet"><img src="./assets/images/ResFinance/reswallet-logo.png" alt="ResWallet logo" width="110"></a>
</p>

**ResWallet is the custom browser identity and signing extension we built for ResFinance.** It gives each user an Ed25519 identity and an extension-owned surface for approving an action before a signature is produced. Its role is to protect signing material and express consent, rather than to hold cryptocurrency balances.

Our starting point was the browser-wallet role demonstrated by [ResVault](https://github.com/apache/incubator-resilientdb-resvault). However, our audit of the pinned upstream version found private-key material crossing into webpage messages, raw-password persistence, an exportable encryption key stored beside ciphertext, and overly broad origin access. We therefore documented a [custom-wallet architecture decision](https://github.com/haseebshaik00/ResFinance/blob/main/docs/adr/0001-reswallet-hardening-strategy.md) and replaced the storage, unlock, bridge, and signing paths. These findings apply to the audited revision; they are not a statement about every subsequent ResVault release. ResWallet preserves the identity-and-approval concept but does not claim drop-in compatibility with upstream ResVault.

#### 1. Creation: protect the seed before storing it

![ResWallet creation diagram: generate a 32-byte seed, derive an Ed25519 public identity, derive an encryption key with Argon2id, and store an AES-256-GCM encrypted seed plus public metadata in Chrome extension storage.](./assets/images/ResFinance/01_ResWallet_Creation.png)

*Figure 3. Wallet creation happens inside the extension. No FastAPI or ResilientDB connection is needed to create the signing identity.*

ResWallet generates or imports a 32-byte seed, derives the Ed25519 public key, and constructs an address from the last 20 bytes of `SHA-256(public_key)`. To protect the seed, the password and a random 16-byte salt pass through Argon2id with 64 MiB of memory, three iterations, and parallelism one. The resulting 256-bit key encrypts the seed with AES-256-GCM using a fresh 12-byte nonce and authenticated wallet metadata.

Chrome extension storage contains one versioned encrypted-seed record, KDF parameters, salt, nonce, and public identity. Plaintext passwords, seeds, and derived keys are not persisted. The unlocked seed exists only in extension memory and is cleared on locking. The vault locks after five minutes without trusted activity in a visible ResFinance tab, and on logout, extension suspension, or restart.

#### 2. Connection: establish a public identity and challenge

![ResWallet connection diagram: the React client reads public wallet status, FastAPI issues a five-minute challenge and persists its hash in ResilientDB, and the extension decrypts its seed internally when unlocked.](./assets/images/ResFinance/02_ResWallet_Connection.png)

*Figure 4. Public identity connects the client to an authentication challenge; unlocking remains local to ResWallet.*

On opening ResFinance, the webpage requests public wallet status through the allowlisted content bridge. Selecting **Connect Wallet** sends the public key and address to `POST /api/v1/auth/challenges`. FastAPI validates the key-address relationship, creates a five-minute challenge, and stores its hash and public security context in ResilientDB. If the wallet is locked, unlocking derives the decryption key again and recovers the seed inside the background security context. The webpage never receives that seed.

#### 3. Authentication: sign an intent, then verify it on the backend

![ResWallet authentication diagram: approve a canonical auth.login intent inside the extension, sign with Ed25519, verify the signature and challenge in FastAPI, and issue memory-only access tokens plus a rotating refresh cookie.](./assets/images/ResFinance/03_ResWallet_Authentication.png)

*Figure 5. Explicit approval produces a signature; backend verification produces a wallet-scoped session.*

The client requests an `auth.login` intent. ResWallet displays the action, origin, resource, network, expiry, and material parameters in its own approval popup. After approval, the background worker signs canonical JSON using Ed25519. The signed context includes a nonce, parameter hash, audience, network, origin, and timestamps, so the signature cannot simply be reused for a different action.

FastAPI verifies the signature, public identity, challenge, origin, parameter hash, expiry, and unused nonce. It then issues an opaque access token held only in API and browser memory, plus a refresh token delivered through an HttpOnly, SameSite=Strict cookie. ResilientDB stores only the refresh-token hash and append-only session markers. Refresh rotates the token; logout revokes the session and locks the wallet. Reloading the application requires a fresh user-approved login.

The same approval boundary protects `split.approve`, `credits.fund`, and `settlement.authorize`. Ordinary Finance entries use the authenticated session; an obligation or settlement change additionally requires its own approved intent.

### ResContract: enforce shared obligations and settlement

[ResContract](https://beacon.resilientdb.com/docs/rescontract) is the ResilientDB ecosystem's smart-contract tooling and execution path. It lets application developers compile, deploy, invoke, and query Solidity contracts against the underlying contract service. Our integration uses the [pinned Apache contract source](https://github.com/apache/incubator-resilientdb/tree/4de5cb43686276ace4307f44839a1de920ab524a/ecosystem/smart-contract/rescontract) and its direct native CLI.

We implemented [`ResFinanceSettlement.sol`](https://github.com/haseebshaik00/ResFinance/blob/main/blockchain/contracts/ResFinanceSettlement.sol) as the authoritative obligation and internal-credit state machine. This is a real local deployment: a pinned Solidity 0.8.28 compiler produces Homestead-compatible bytecode, a deployment job invokes Apache's CLI, and FastAPI reads the resulting contract address and gateway caller from a public deployment registry mounted read-only. Four private contract replicas and a client proxy execute the contract on a network separate from the application's KV cluster.

![ResContract flow: create a split and pending obligations, collect debtor decisions, fund internal credits, execute partial or full settlement through a verified FastAPI gateway, then append receipt-backed group and Finance events; reconcile interrupted confirmations.](./assets/images/ResFinance/rescontract-flow.png)

*Figure 6. ResWallet supplies consent, FastAPI verifies the intent, ResContract determines settlement state, and ResilientDB preserves the application evidence.*

For an expense, the payer signs the exact split. FastAPI verifies that the signed actor matches the authenticated payer, that each participant belongs to the group, that shares sum to the expense total, and that the group version is current. It then creates one pending contract obligation for each debtor. Each debtor can approve or reject their own share. Approval opens a payable in the debtor's Finance projection and a receivable in the creditor's, with the contract receipt attached.

A debtor can fund internal credits and authorize a partial or full settlement. The contract checks the debtor, positive amount, obligation status, sufficient credits, overpayment, and replay markers before updating balances and settled amounts. The supported state machine includes `PENDING`, `OPEN`, `PARTIALLY_SETTLED`, `SETTLED`, `REJECTED`, and `CANCELLED`; the dashboard exposes approval, rejection, and partial/full settlement. Credits are non-redeemable accounting entries with no cash value.

There is a deliberate trust boundary here: **FastAPI verifies Ed25519 signatures before invoking ResContract.** The Solidity contract receives verified actor identifiers and intent/nonce hashes; it does not independently verify the wallet signature. The private gateway and network restriction are therefore part of the authorization model. Group creation and membership are authenticated application events, while contract-affecting actions require signatures.

We also had to address restart durability. Our local compatibility patch moves the pinned contract service to LevelDB and persists account membership, runtime code, and selector mappings. For credit balances, the contract stores `logical_balance + 1`, preserving a logical zero as a nonzero storage slot across restart. These are documented adaptations of the pinned stack, rather than assumptions that a successful in-memory execution is sufficient.

Finally, settlement spans two systems, so we use a request/confirmation saga. ResFinance appends a settlement request, calls ResContract, re-queries the receipt and obligation, and then appends the confirmation and both Finance updates. If a process stops after the contract commits, reconciliation finds the unconfirmed request and the existing receipt, then completes the missing events idempotently. Our local acceptance exercised this interruption and full-stack restart without duplicating the confirmation.

### MSPCIFormer: from forecasting research to a usable scenario

#### The paper and its architecture

Our forecasting foundation is [*MSPCIFormer: A Multi-Scale Patching Channel-Independent Transformer for Cryptocurrency Price Forecasting*](https://doi.org/10.1111/exsy.70343), by Huali Zhao, Martin Crane, and Marija Bezbradica, published in *Expert Systems* in 2026. Its architecture combines temporal patches at different scales, a Transformer encoder, and learned aggregation of scale-specific outputs. Processing channels independently reduces forced mixing of asset series whose relationships may change over time. The paper studies BTC, ETH, and ADA targets using eight crypto price series and evaluates multiple forecast horizons with holdout and walk-forward testing.

![Original Figure 2 from Zhao, Crane, and Bezbradica: input data enters channel-independent multi-scale patching, Transformer encoding, and an aggregation layer with learnable weights.](./assets/images/ResFinance/mspciformer-paper-figure2.jpg)

*Figure 7. Original MSPCIFormer architecture, reproduced from Figure 2 of [Zhao, Crane, and Bezbradica (2026)](https://doi.org/10.1111/exsy.70343). Source: [Wiley's original figure](https://onlinelibrary.wiley.com/cms/asset/3ab3c31d-2efc-4ace-89f3-74e810a8743e/exsy70343-fig-0002-m.jpg). Credit belongs to the original authors and publisher; this is not a ResFinance diagram.*

Our implementation is a clean-room three-asset adaptation, not an exact reproduction of the paper or copied author-repository code. It uses completed daily BTC, ETH, and SOL prices and directly predicts all seven future daily prices for each asset. The local configuration uses a five-day input window, patch sizes four and five, stride two, a 16-dimensional encoder, two attention heads, one Transformer layer, and dropout of 0.2.

#### Our extension: Volatility-Adaptive Scale Aggregation

We asked whether a model should combine temporal scales differently when volatility changes. Our proposed extension, **VASA**, adds a small network that converts recent per-asset volatility into scale-logit adjustments. After a softmax, the aggregation weights can vary by input sample and asset. The original adaptation uses global learned scale weights; VASA conditions those weights on recent market behavior. Candidate volatility windows were seven, fourteen, and thirty days, selected using validation data.

![ResFinance research flow: completed daily BTC/ETH/SOL prices feed the original and VASA adaptations, validation selects a checkpoint, ResilientDB stores the verified bundle, daily ingestion enables inference-only refresh, and forecasts combine with covariance and risk targets for portfolio scenarios.](./assets/images/ResFinance/research-pipeline.png)

*Figure 8. Training and comparison happen in a research run. Daily operation ingests market data and reuses the selected checkpoint for inference.*

Our active experiment used 2,409 aligned daily observations from April 10, 2020 through November 13, 2026. We preserved chronological train/validation/test splits, seven-day embargoes, three expanding walk-forward folds, and seeds 2025, 2026, and 2027. Model selection used validation MAPE, with the final holdout reserved for reporting results. The saved preprocessing parameters prevent the dashboard from fitting a new scaler on future data.

| Held-out measure | Original MSPCIFormer adaptation | VASA-MSPCIFormer |
|---|---:|---:|
| BTC Day-7 price MAE | $3,582.00 | $3,596.83 |
| ETH Day-7 price MAE | $173.89 | $174.64 |
| SOL Day-7 price MAE | $9.0293 | $9.0792 |
| Seven-day return MAE | 5.8541% | 5.8824% |
| Directional accuracy | 50.46% | 49.60% |
| All-horizon MAPE | 4.4252% | 4.4619% |

*These are ResFinance's [November 14 research results](https://github.com/haseebshaik00/ResFinance/blob/main/docs/research/mspciformer-vasa-phase1-v2.md), not the original paper's results or a live performance measure.*

VASA did not improve the primary untouched holdout, and validation selected the original adaptation. We therefore proceeded with the original MSPCIFormer checkpoint for the dashboard and retained VASA as the evaluated research extension. This conclusion is intentionally bounded: it supports selecting between these two implementations under our protocol, not a claim of superiority over all forecasting methods or profitable trading. Directional accuracy close to 50% also makes the limits of the signal clear.

#### Forecasts, portfolio policy, and daily automation

The active forecast inputs are **Coin Metrics completed daily prices only**. CoinGecko is retained as a current-quote adapter, but it does not feed the active forecast. Earlier sentiment, on-chain, multimodal, and fifteen-day experiments are archival; they are not part of the dashboard or daily refresh.

The selected checkpoint produces point forecasts. The dashboard's **Historical Error Range** applies empirical P10/P50/P90 held-out residual quantiles to that path. This communicates past model error; it is not a validated 80% prediction interval, and those bands are not portfolio inputs.

For allocation, the backend calculates each raw Day-7 return as `predicted_price / observed_price - 1`. It estimates Ledoit-Wolf covariance from 365 aligned daily returns and scales it by seven. A long-only conditional crypto optimizer maximizes `expected return − 5 × variance`, with weights summing to one inside the crypto sleeve. CLARABEL is tried first, then SCS on the same objective; failure returns an explicit error.

The saved risk questionnaire determines the strategic targets:

| Profile | BTC | ETH | SOL | USD cash |
|---|---:|---:|---:|---:|
| Conservative | 20% | 15% | 5% | 60% |
| Balanced | 25% | 40% | 15% | 20% |
| Growth | 30% | 35% | 25% | 10% |

Investment horizon, risk tolerance, and inverted liquidity needs produce the risk score. The profile fixes total crypto exposure and cash. A confidence factor derived from held-out directional skill and predicted-signal-to-error ratio blends the optimizer's mix with the strategic crypto mix. That factor only refines BTC/ETH/SOL within the chosen sleeve. USD cash stays fixed, and largest-remainder reconciliation makes the final amounts sum exactly to the entered capital. This confidence is a blending policy, not a probability of profit.

Every research run records dataset, code, configuration, dependency, environment, model, and artifact hashes, along with seeds and chronological splits. Checkpoints, preprocessing, predictions, metrics, and figures are persisted and restored through ResilientDB's encrypted blob repository. Public market observations carry provider attribution and the documented non-commercial research terms.

For daily operation, GitHub Actions schedules the local macOS ARM64 self-hosted runner at **6:00 AM fixed PST**. The wrapper uses the previous PST calendar date as the provider cutoff and checks that it is a completed UTC market day. It fetches and validates BTC/ETH/SOL history through that date, persists an immutable observation archive in ResilientDB, and commits only a bounded dated ingestion receipt. The next forecast read can restore the verified checkpoint and run inference on newer eligible observations; it never retrains per dashboard request. An optional macOS catch-up dispatcher checks for same-day evidence and workflow runs before dispatching a missed run. If coverage is stale, the API retains the real forecast dates and explains why. This workflow depends on the runner, Docker services, provider access, and repository permissions being available.

### How the ecosystem connects in practice

The ExpoLab ecosystem becomes one application through FastAPI's application layer: React calls a generated `/api/v1` client, authentication resolves the wallet identity, and services invoke the repositories or verified contract gateway. A Finance read calls `EncryptedEventRepository.load_stream()`, scans the wallet's `idx:` prefix using the native KV client's `get_key_range_with_version`, fetches the referenced `evt:` records, decrypts and hash-checks their payloads, verifies contiguous versions, and runs the domain reducer. Writes check `cmd:` idempotency records and expected versions before appending encrypted events and indexes. ResWallet's extension bridge supplies only public identity and approved signatures; the Groups service verifies them before invoking `contract_tools`, then attaches confirmed receipts to group and Finance events. Meanwhile, the forecast repository reads the latest active research manifest, restores hash-verified blobs, selects completed observations, and calls MSPCIFormer inference. ResilientDB ties these paths together through persisted evidence, while each module retains its own authority: the wallet signs, the contract decides settlement state, and the model supplies research forecasts.

## ResFinance Demo

The best way to understand the product is to follow the three dashboards in order. The screenshots below use **November 2026** as the reporting month. They show the application rendered with clearly identified demonstration records and a replay of retained November research evidence; they do not expose a personal wallet's finances or claim current market prices. The screen captures illustrate use, while the repository's acceptance records document real-stack verification.

### Personal Finance: understand the savings behind the number

![Personal Finance dashboard for November 2026, showing demonstration income, expenses, available savings, transaction history, and budget commitments.](./assets/images/ResFinance/demo-finance-november.png)

*Figure 9. Personal Finance with November demonstration records. The summary links recorded activity to an explicit savings calculation.*

Start by choosing **November 2026** in the reporting-month picker. The top cards distinguish the all-recorded current balance from the selected month's income, expenses, and available savings. Expand **Add A Finance Record** to add an income or expense, set a category budget, or define a recurring item. A recorded transaction can reference its recurring entry, allowing the calculation to exclude that expected item once it has been matched.

The cash-flow panel explains the savings components. **Recent Transactions** shows the ledger, and **Budgets & Commitments** compares actual spending with monthly limits while listing recurring items and obligations. Archive-style correction controls append void or deactivation events instead of erasing history. Budget limits serve as planning guardrails; they are not automatically treated as spent money.

The calculation is explicit:

```text
Actual savings    = recorded income − recorded expenses
Projected savings = actual savings
                    + unmatched recurring income − unmatched recurring expenses
                    + confirmed receivables − confirmed payables
Available savings = max(0, projected savings)
```

![November financial trends and Smart Savings Insights, including category spending, running balance, six-month cash-flow history, and evidence-linked answers.](./assets/images/ResFinance/demo-finance-insights-november.png)

*Figure 10. Trends and Smart Savings Insights use the selected month's demonstration records. Evidence cards identify the records behind an explanation.*

Continue down the page to compare spending by category, the running daily balance, and exactly six months of income, expense, and available-savings history. Then ask **Smart Savings Insights** a question such as “What is my available savings?” The backend assembles an authorized fact bundle from Finance, Groups, and the saved risk profile. The optional pinned local Qwen model selects fact IDs; the server validates them and renders the final statements from verified evidence. It falls back to deterministic templates when the model is unavailable or its selection is invalid. It cannot write records, approve obligations, invoke the wallet, or trade.

### Friends & Groups: turn a split into an agreed obligation

![Friends & Groups dashboard with a November demonstration group, participant balances, internal credits, and obligations.](./assets/images/ResFinance/demo-groups-november.png)

*Figure 11. The November group example shows outstanding obligations and internal-credit balances. Wallet addresses and participants are demonstration identities.*

Create a group with **New Group**, give yourself a display name, and add friends by wallet address. The group owner controls membership. The network overview combines approved obligations across groups to show effective payables, receivables, and signed balances with individual counterparties. The active group then shows members, your credits, what you owe, and what you are owed.

Open **Update the Group** to add an expense. The connected wallet is the payer. Select the participants and choose an equal split or exact amounts; included shares must reconcile to the total in cents. The payer's own share creates no debt. Review the proposed split in ResWallet and approve it. Other participants see pending shares under **Obligations**, where each debtor can approve or reject their own obligation.

![A November demonstration obligation showing original amount, settled amount, outstanding balance, and the partial-or-full settlement control.](./assets/images/ResFinance/demo-group-obligations-november.png)

*Figure 12. Partial settlement preserves the original obligation and displays the exact outstanding amount.*

After approving a share, fund internal credits through the wallet-approved control and enter a partial or full amount under **Settle with credits**. The backend waits for contract confirmation before reflecting the result in Finance. Use **Expenses** to review the original split and **Notifications** to review group updates. The footer exposes the projection version, update time, and encrypted source-event references. Funding credits does not charge a bank account or purchase cryptocurrency.

### Crypto Intelligence: explore a savings-based scenario

![Crypto Intelligence showing a November historical research replay with completed BTC/ETH/SOL market prices, seven-day forecast, and model-error visualization.](./assets/images/ResFinance/demo-crypto-november.png)

*Figure 13. November research replay: the market cutoff is November 13, 2026 and the forecast dates are November 14–20. “Current” refers to the replay date, not today's market.*

Choose **November 2026** as the savings month. The market cards show each asset's observed cutoff price, predicted Day-7 price, and cumulative predicted return. Switch the chart between BTC, ETH, and SOL, inspect the forecast dates, and read the freshness warning when present. The Historical Error Range shows past held-out error around the forecast visualization.

![Portfolio allocation showing the November Balanced-profile research example, fixed USD cash, exact BTC/ETH/SOL amounts, risk questionnaire, model adjustments, and provenance.](./assets/images/ResFinance/demo-crypto-allocation-november.png)

*Figure 14. The retained $1,000 Balanced-profile example allocates $267.20 to BTC, $386.44 to ETH, $146.36 to SOL, and $200.00 to USD cash. These are historical research scenario amounts, not executed holdings.*

Available savings fills **Savings from Personal Finance** automatically. Complete the risk questionnaire using your investment horizon, risk tolerance, and liquidity needs, then save the profile. The allocation donut and table show strategic targets, confidence-weighted model adjustments, and reconciled dollar amounts. In the retained November Balanced example, the model's approximately 3.39% blend makes a small adjustment within the 80% crypto sleeve while the 20% cash reserve stays fixed.

To explore a different amount, edit the capital and select **Analyze Scenario**. The table recalculates while the Finance records and default savings source remain unchanged. Finally, expand **Historical Model Accuracy and Provenance** to inspect the Original/VASA errors, selected run, model version, snapshot, and market cutoff. Predicted portfolio return and estimated volatility describe the scenario's assumptions; they do not establish future returns.

## Our Future Take

The local implementation gives us a foundation for the next stage. We see five directions for further work:

1. **Integrate ResToken.** We plan to explore an explicit ResToken integration for future token-related workflows. This would require a reviewed token model, authorization rules, and a clear migration boundary; today's internal settlement credits would not silently become redeemable tokens.
2. **Move toward production deployment.** We want to make ResFinance usable beyond the local environment. Production remains a future milestone, contingent on the required cloud feasibility review and architecture decision covering failure domains, persistence, recovery, key management, backups, and operations.
3. **Strengthen forecasting evaluation.** We want longer prospective evaluation, stronger baseline comparisons, regime-specific analysis, and calibrated uncertainty before drawing broader conclusions about model utility. The VASA result gives us a concrete starting point for refining adaptive aggregation.
4. **Improve explanation and traceability.** We want users to follow an allocation back through its risk target, covariance assumptions, forecast, and source observations, with clearer comparisons between scenarios.
5. **Make onboarding and shared workflows easier.** We want a smoother wallet setup and recovery experience, more accessible mobile interactions, and clearer obligation reminders, while preserving explicit approval and append-only history.

## Conclusion

Building ResFinance taught us that a useful finance application needs more than a dashboard of numbers. It needs a way to explain those numbers, maintain agreement between participants, and keep consequential actions tied to the person approving them. The most valuable part of the project is the connection: a shared expense becomes a verified obligation, a confirmed settlement updates the financial view, and available savings becomes the starting point for transparent research scenarios.

ResilientDB gave us a common persistent foundation, ResWallet gave us an explicit identity and approval boundary, ResContract gave us deterministic settlement rules, and MSPCIFormer gave us a research model we could evaluate and connect to the product. We also learned to retain inconvenient results: VASA was our proposed extension, but the measured comparison selected the original adaptation. That evidence-first approach is the standard we want to carry into ResFinance's next stage.

Explore the [ResFinance repository](https://github.com/haseebshaik00/ResFinance), its [local demo runbook](https://github.com/haseebshaik00/ResFinance/blob/main/docs/local-demo-runbook.md), and the [active research protocol](https://github.com/haseebshaik00/ResFinance/blob/main/docs/research/mspciformer-vasa-phase1-v2.md). We hope the project offers a practical example of how the ResilientDB ecosystem can support a financial workflow whose records, approvals, and model assumptions remain visible.

**Authors:** [Shaik Haseeb Ur Rahman](https://github.com/haseebshaik00) and [Anish Kataria](https://github.com/AnishK10).

*Visual credits: Apache ResilientDB and ExpoLab logos come from their official websites; ResFinance and ResWallet marks belong to the project. The three wallet diagrams were supplied for this article. Figure 7 is the original Wiley-hosted paper figure, attributed above. Figure 1 is an AI-generated conceptual illustration. Architecture and research-flow diagrams were created for this article; demonstration screenshots are identified in their captions.*

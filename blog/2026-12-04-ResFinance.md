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

![*Figure 1: The ResFinance technology ecosystem, illustrating how Apache ResilientDB, ResWallet, ResContract, and MSPCIFormer collectively power a unified, blockchain-enabled, and AI-driven financial platform.*](./assets/images/ResFinance/1-ResFinance-Ecosystem.png)

## ResFinance: AI-Powered Intelligent Finance Built on ResilientDB

**ResFinance is an AI-powered finance platform built on ResilientDB, integrating ResWallet, a custom-built blockchain identity wallet, and ResContract-powered smart contracts to enable personal finance management, secure bill splitting, and ML-driven cryptocurrency investment insights.**

At the core of ResFinance are three interconnected dashboards: **Personal Finance, Friends & Groups (Bill Splitting), and Crypto Intelligence**, each addressing a distinct aspect of financial management while contributing to a unified financial workflow. The **Personal Finance** dashboard enables users to track income and expenses, manage budgets, schedule recurring transactions, and monitor their actual, projected, and available savings. It also incorporates **Smart Savings Insights**, which provides personalized explanations of financial activity and savings. The **Friends & Groups** dashboard extends this experience to collaborative financial management, allowing users to create groups, split shared expenses, approve obligations, and reconcile partial or complete settlements through **ResContract** smart contracts. Confirmed group obligations are reflected as receivables or payables within Personal Finance, ensuring that outstanding balances are incorporated into savings calculations. Building upon this financial foundation, the **Crypto Intelligence** dashboard combines the user's available savings, preferred risk profile, and seven-day cryptocurrency forecasts generated by our **MSPCIFormer** adaptation to construct risk-aware portfolio allocations across **Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and USD cash**.

From an architectural standpoint, ResFinance is built using **React, TypeScript, and Vite** for the frontend, supported by a **FastAPI** backend organized as a modular monolith with dedicated domain, application, and infrastructure layers. **Apache ResilientDB** serves as the underlying distributed ledger, preserving encrypted financial records through an append-only, event-driven persistence model. **ResWallet** establishes user identity and enables cryptographic authentication and explicit authorization, while **ResContract** governs shared expense obligations and settlement state transitions. The **MSPCIFormer** forecasting model complements this blockchain infrastructure by providing research-driven cryptocurrency forecasts that inform risk-aware portfolio optimization.

![*Figure 2: The ResFinance landing page, showcasing ResWallet-based authentication and three integrated financial dashboards: Personal Finance, Friends & Groups, and Crypto Intelligence, powered by Apache ResilientDB.*](./assets/images/ResFinance/2-ResFinance-Landing-Page.png)

***Financial Precision and Operational Boundaries:** Financial accuracy and data consistency are fundamental considerations throughout the implementation of ResFinance. All USD amounts are represented internally as integer cents, while cryptocurrency prices, returns, and portfolio allocation weights are exchanged across API boundaries as validated decimal strings. Numerical model fitting and portfolio optimization are performed in memory, with final monetary allocations reconciled to exact cents, ensuring financial precision while supporting the numerical computations required for machine learning and investment analysis. Shared expense settlements operate using internal credits with no monetary value, while cryptocurrency portfolio allocations are presented as hypothetical investment scenarios for informational purposes. The platform does not facilitate fiat or cryptocurrency transfers, hold exchange assets, or execute trades. Within these operational boundaries, ResFinance demonstrates how **distributed ledger technology, cryptographic identity, smart contracts, and machine learning** can work together to deliver a connected, verifiable, and intelligent financial management experience.*

### System Architecture and End-to-End Workflow

The architecture of ResFinance is designed around a clear separation of responsibilities between the client, application services, blockchain infrastructure, and machine learning pipelines. Each component operates within an explicitly defined boundary, ensuring that sensitive cryptographic operations remain client-side, business logic is centrally orchestrated, and financial state remains consistent across the platform.

![*Figure 3: The ResFinance system architecture, illustrating component interactions, cryptographic authorization, backend orchestration, blockchain persistence, smart contract execution, and machine learning workflows.*](./assets/images/ResFinance/resfinance-architecture.png)

- **Client Communication and Cryptographic Authorization:** The frontend communicates with FastAPI through an OpenAPI-generated typed REST client, with requests routed through `/api/v1`. ResWallet maintains an isolated cryptographic signing environment, storing the private seed in encrypted form and retaining unlocked signing keys in the extension's background memory. Authentication challenges and sensitive financial operations are explicitly approved and signed within ResWallet, ensuring that private signing keys never leave the wallet.

- **Backend Orchestration and State Management:** The FastAPI modular monolith separates responsibilities across four layers: the presentation layer handles REST endpoints, authentication, and request validation; the application layer orchestrates workflows, verifies signed intents, and enforces authorization; the domain layer defines business rules, events, reducers, and state transitions; and the infrastructure layer manages repositories, blockchain gateways, and ML services. Financial actions are persisted as append-only domain events, from which reducers reconstruct consistent and traceable financial projections.

- **Blockchain Persistence and Smart Contract Execution:** Apache ResilientDB operates with four key-value replicas, a client proxy, and LevelDB persistence, storing financial events, authentication hashes, market observations, and research artifacts through dedicated repositories with sensitive payload encryption. A separate ResContract deployment, comprising four contract replicas and a client proxy, executes the `ResFinanceSettlement.sol` smart contract through a private native CLI gateway. Confirmed contract receipts establish authoritative settlement state, while background reconciliation workers recover missing confirmation events to maintain consistency between contract state and financial projections.

- **Research and Inference Pipeline:** Offline experimentation and model training are separated from online inference. Daily market observations from Coin Metrics, research manifests, model checkpoints, and supporting artifacts are persisted in ResilientDB. During inference, the backend retrieves and verifies the selected MSPCIFormer checkpoint, generates cryptocurrency forecasts, and combines them with covariance estimates, the user's risk profile, and available savings through a downstream portfolio optimization service, eliminating the need for per-request model training.

- **End-to-End Financial Workflow:** Consider a user paying for a shared dinner through Friends & Groups. The payer authorizes the split through ResWallet, and each debtor approves or rejects their assigned obligation. Following ResContract confirmation, corresponding domain events are persisted in ResilientDB and reflected as receivables and payables in Personal Finance. Partial or complete settlements trigger subsequent financial updates, with reconciliation workers recovering missing confirmation events when necessary. The resulting available savings, accounting for outstanding obligations and recurring commitments, becomes the default scenario capital for Crypto Intelligence, where it is combined with cryptocurrency forecasts and the user's risk profile to construct a hypothetical portfolio allocation.

Together, these architectural components enable financial actions initiated within one dashboard to propagate across the platform through cryptographic authorization, smart contract execution, event persistence, state reconstruction, and machine learning inference, without requiring manual synchronization between independent financial tools.

### Apache ResilientDB: The Backbone of ResFinance's Data Architecture

<div style="display: flex; flex-direction: row; justify-content: center; align-items: center; column-gap: 70px; margin: 20px 0;">
  <a href="https://expolab.org/">
    <img src="./assets/images/ResFinance/expolab-logo.png" alt="ExpoLab" style="width: 280px; display: inline-block; vertical-align: middle; background: #0b1324; padding: 12px; border-radius: 12px;">
  </a>
  <a href="https://resilientdb.apache.org/">
    <img src="./assets/images/ResFinance/resilientdb-logo.png" alt="Apache ResilientDB" style="width: 280px; display: inline-block; vertical-align: middle;">
  </a>
</div>

<p align="center">
  <strong>Figure 4: ExpoLab & Apache ResilientDB: The Technological Foundation of ResFinance</strong>
</p>

[Apache ResilientDB](https://resilientdb.apache.org/) is a distributed-ledger platform developed from research in fault-tolerant consensus and distributed transaction processing, with roots in the [Exploratory Systems Lab at UC Davis](https://expolab.org/). It provides the replicated execution and storage foundation on which applications can build auditable records. The [Apache source repository](https://github.com/apache/incubator-resilientdb) and [Beacon documentation](https://beacon.expolab.org/docs/resilientdb) describe the wider ecosystem.

In ResFinance, ResilientDB is the **only persistent application and research database**. It stores authentication challenge and refresh-token hashes, revocation and nonce-use markers, Finance and Groups events, risk-profile events, market observations, research manifests, and encrypted model artifacts. We do not maintain a second persistent cache or a separate analytics database.

Our local KV topology consists of 4 replicas and a private client proxy, with LevelDB-backed durable volumes. We pinned the upstream source to commit [`4de5cb43686276ace4307f44839a1de920ab524a`](https://github.com/apache/incubator-resilientdb/commit/4de5cb43686276ace4307f44839a1de920ab524a) and built a narrow native-CLI adapter around its tested operations. This is the path used by the application, rather than a browser-to-GraphQL connection. The event design makes the database useful beyond storing a final balance. An event contains its schema and aggregate versions, UTC timestamp, pseudonymous identifiers, payload hash, source references, and an optional contract receipt. Sensitive payloads use AES-256-GCM; the event metadata is authenticated as additional data. A correction appends a compensating event rather than overwriting the original history. A reducer can replay the stream to recover the current financial view.

Writes also carry idempotency keys. Repeating the same command returns its original result; reusing that key for different content produces a conflict. Expected-version checks reject stale commands. This protects the application from ordinary retries and conflicting edits, while retaining the evidence used to calculate the displayed projection. For research, we use content-addressed storage. Large artifacts are compressed, encrypted, divided into 256 KiB logical chunks and 48 KiB CLI-safe transport segments, and verified by segment, chunk, and full-content hashes on restoration. Public provider observations retain source, retrieval, availability, response-hash, and terms metadata. The complete trained bundle stays in ResilientDB; Git stores source, configuration, and bounded evidence.

### ResWallet: Secure Identity and Cryptographic Authorization

<table style="border: none; width: 100%;">
  <tr>
    <td style="width: 220px; vertical-align: middle; border: none; padding-right: 25px;">
      <a href="https://github.com/haseebshaik00/ResFinance/tree/main/reswallet">
        <img src="./assets/images/ResFinance/reswallet-logo.png" alt="ResWallet logo" width="200" height="200">
      </a>
    </td>
    <td style="vertical-align: middle; border: none;">
      <strong><a href="https://github.com/haseebshaik00/ResFinance/tree/main/reswallet">ResWallet</a> is the custom-built browser identity and signing wallet for ResFinance</strong>, providing an `Ed25519` identity, isolated key management, and explicit approval of sensitive operations rather than cryptocurrency custody. Inspired by <a href="https://github.com/apache/incubator-resilientdb-resvault">ResVault</a>, we redesigned its storage, unlock, communication, and signing mechanisms after identifying private-key exposure through webpage messages, plaintext password persistence, an exportable encryption key stored alongside ciphertext, and broad origin access in the audited revision. Our <a href="https://github.com/haseebshaik00/ResFinance/blob/main/docs/adr/0001-reswallet-hardening-strategy.md">architecture decision</a> documents these findings and the resulting security design; they do not characterize subsequent ResVault releases or imply drop-in compatibility.
    </td>
  </tr>
</table>


*Figure 5: ResWallet's end-to-end architecture for identity creation, encrypted key storage, challenge-based authentication, and cryptographic authorization.*

**Wallet Creation:** ResWallet generates or imports a 32-byte seed, derives an Ed25519 keypair, and constructs the wallet address from the last 20 bytes of `SHA-256(public_key)`. Argon2id derives a 256-bit encryption key from the user's password and a random salt, enabling AES-256-GCM encryption of the seed before it is persisted alongside public metadata in Chrome extension storage. No plaintext passwords, seeds, or derived keys are persisted. Unlocked signing material remains exclusively in extension memory and is cleared when the wallet locks, including after five minutes without trusted activity in a visible ResFinance tab, logout, suspension, or restart.

**Wallet Connection:** The React frontend retrieves public wallet status through an allowlisted content bridge. Selecting **Connect Wallet** sends the public key and address to FastAPI through `POST /api/v1/auth/challenges`. After validating the key-address relationship, the backend generates a five-minute authentication challenge and records its hash and public security context in ResilientDB. If unlocking is required, ResWallet derives the encryption key again and decrypts the seed locally without exposing it to the webpage or backend.

**Authentication and Authorization:** ResWallet displays the `auth.login` intent in its own approval popup and signs its canonical JSON representation using Ed25519 only after explicit user approval. FastAPI verifies the signature, identity, challenge, signed context, expiry, and nonce before issuing a wallet-scoped session with a memory-only opaque access token and an HttpOnly, SameSite=Strict refresh cookie. ResilientDB persists refresh-token hashes and append-only session markers; refresh rotates the token, logout revokes the session and locks the wallet, and application reload requires renewed approval. The same signing boundary protects `split.approve`, `credits.fund`, and `settlement.authorize`, while ordinary finance entries use the authenticated session.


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

***Bringing the Ecosystem Together:** ResFinance integrates these technologies through FastAPI's application layer, establishing a unified yet modular architecture in which each component retains a distinct responsibility. ResWallet provides cryptographic identity and transaction authorization, ResContract governs obligation and settlement state, MSPCIFormer delivers cryptocurrency price forecasts, and Apache ResilientDB serves as the common persistent foundation across application and research workflows. Together, these technologies enable ResFinance to combine secure financial management, verifiable social transactions, and AI-driven financial intelligence within a single integrated platform.*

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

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

![*Figure 3: The ResFinance system architecture, illustrating component interactions, cryptographic authorization, backend orchestration, blockchain persistence, smart contract execution, and machine learning workflows.*](./assets/images/ResFinance/3-ResFinance-Architecture.png)

- **Client Communication and Cryptographic Authorization:** The frontend communicates with FastAPI through an OpenAPI-generated typed REST client, with requests routed through `/api/v1`. ResWallet maintains an isolated cryptographic signing environment, storing the private seed in encrypted form and retaining unlocked signing keys in the extension's background memory. Authentication challenges and sensitive financial operations are explicitly approved and signed within ResWallet, ensuring that private signing keys never leave the wallet.

- **Backend Orchestration and State Management:** The FastAPI modular monolith separates responsibilities across four layers: the presentation layer handles REST endpoints, authentication, and request validation; the application layer orchestrates workflows, verifies signed intents, and enforces authorization; the domain layer defines business rules, events, reducers, and state transitions; and the infrastructure layer manages repositories, blockchain gateways, and ML services. Financial actions are persisted as append-only domain events, from which reducers reconstruct consistent and traceable financial projections.

- **Blockchain Persistence and Smart Contract Execution:** Apache ResilientDB operates with four key-value replicas, a client proxy, and LevelDB persistence, storing financial events, authentication hashes, market observations, and research artifacts through dedicated repositories with sensitive payload encryption. A separate ResContract deployment, comprising four contract replicas and a client proxy, executes the `ResFinanceSettlement.sol` smart contract through a private native CLI gateway. Confirmed contract receipts establish authoritative settlement state, while background reconciliation workers recover missing confirmation events to maintain consistency between contract state and financial projections.

- **Research and Inference Pipeline:** Offline experimentation and model training are separated from online inference. Daily market observations from Coin Metrics, research manifests, model checkpoints, and supporting artifacts are persisted in ResilientDB. During inference, the backend retrieves and verifies the selected MSPCIFormer checkpoint, generates cryptocurrency forecasts, and combines them with covariance estimates, the user's risk profile, and available savings through a downstream portfolio optimization service, eliminating the need for per-request model training.

- **End-to-End Financial Workflow:** Consider a user paying for a shared dinner through Friends & Groups. The payer authorizes the split through ResWallet, and each debtor approves or rejects their assigned obligation. Following ResContract confirmation, corresponding domain events are persisted in ResilientDB and reflected as receivables and payables in Personal Finance. Partial or complete settlements trigger subsequent financial updates, with reconciliation workers recovering missing confirmation events when necessary. The resulting available savings, accounting for outstanding obligations and recurring commitments, becomes the default scenario capital for Crypto Intelligence, where it is combined with cryptocurrency forecasts and the user's risk profile to construct a hypothetical portfolio allocation.

Together, these architectural components enable financial actions initiated within one dashboard to propagate across the platform through cryptographic authorization, smart contract execution, event persistence, state reconstruction, and machine learning inference, without requiring manual synchronization between independent financial tools.

### Apache ResilientDB: The Backbone of ResFinance's Data Architecture

<div style="display: flex; flex-direction: row; justify-content: center; align-items: center; column-gap: 70px; margin: 20px 0;">
  <a href="https://expolab.org/">
    <img src="./assets/images/ResFinance/4.1-expolab-logo.png" alt="ExpoLab" style="width: 280px; display: inline-block; vertical-align: middle; background: #0b1324; padding: 12px; border-radius: 12px;">
  </a>
  <a href="https://resilientdb.apache.org/">
    <img src="./assets/images/ResFinance/4.2-resilientdb-logo.png" alt="Apache ResilientDB" style="width: 280px; display: inline-block; vertical-align: middle;">
  </a>
</div>

<p align="center">
  <strong>Figure 4: ExpoLab & Apache ResilientDB: The Technological Foundation of ResFinance</strong>
</p>

[Apache ResilientDB](https://resilientdb.apache.org/) is a distributed-ledger platform developed from research in fault-tolerant consensus and distributed transaction processing, with roots in the [Exploratory Systems Lab at UC Davis](https://expolab.org/). It provides the replicated execution and storage foundation on which applications can build auditable records. The [Apache source repository](https://github.com/apache/incubator-resilientdb) and [Beacon documentation](https://beacon.expolab.org/docs/resilientdb) describe the wider ecosystem.

In ResFinance, ResilientDB is the **only persistent application and research database**. It stores authentication challenge and refresh-token hashes, revocation and nonce-use markers, Finance and Groups events, risk-profile events, market observations, research manifests, and encrypted model artifacts. We do not maintain a second persistent cache or a separate analytics database.

Our local KV topology consists of 4 replicas and a private client proxy, with LevelDB-backed durable volumes. We pinned the upstream source to commit [`4de5cb43686276ace4307f44839a1de920ab524a`](https://github.com/apache/incubator-resilientdb/commit/4de5cb43686276ace4307f44839a1de920ab524a) and built a narrow native-CLI adapter around its tested operations. This is the path used by the application, rather than a browser-to-GraphQL connection. The event design makes the database useful beyond storing a final balance. An event contains its schema and aggregate versions, UTC timestamp, pseudonymous identifiers, payload hash, source references, and an optional contract receipt. Sensitive payloads use AES-256-GCM; the event metadata is authenticated as additional data. A correction appends a compensating event rather than overwriting the original history. A reducer can replay the stream to recover the current financial view.

Writes also carry idempotency keys. Repeating the same command returns its original result; reusing that key for different content produces a conflict. Expected-version checks reject stale commands. This protects the application from ordinary retries and conflicting edits, while retaining the evidence used to calculate the displayed projection. For research, we use content-addressed storage. Large artifacts are compressed, encrypted, divided into 256 KiB logical chunks and 48 KiB CLI-safe transport segments, and verified by segment, chunk, and full-content hashes on restoration. Public provider observations retain source, retrieval, availability, response-hash, and terms metadata. The complete trained bundle stays in ResilientDB; Git stores source, configuration, and bounded evidence.

### ResWallet: Secure Identity & Cryptographic Authorization

<table style="border: none; width: 100%;">
<tr>
<td style="width: 220px; vertical-align: middle; border: none; padding-right: 25px; text-align: center;">
<a href="https://github.com/haseebshaik00/ResFinance/tree/main/reswallet">
<img src="./assets/images/ResFinance/5-reswallet-logo.png" alt="ResWallet logo" width="200" height="200">
</a>
<br>
<small><strong>Figure 5:</strong> ResWallet</small>
</td>
<td style="vertical-align: middle; border: none;">
<strong><a href="https://github.com/haseebshaik00/ResFinance/tree/main/reswallet">ResWallet</a> is the custom-built browser identity and signing wallet for ResFinance</strong>, providing an <code>Ed25519</code> identity, isolated key management, and explicit approval of sensitive operations rather than cryptocurrency custody. Inspired by <a href="https://github.com/apache/incubator-resilientdb-resvault">ResVault</a>, we redesigned its storage, unlock, communication, and signing mechanisms after identifying private-key exposure through webpage messages, plaintext password persistence, an exportable encryption key stored alongside ciphertext, and broad origin access in the audited revision. Our <a href="https://github.com/haseebshaik00/ResFinance/blob/main/docs/adr/0001-reswallet-hardening-strategy.md">architecture decision</a> documents these findings and the resulting security design; they do not characterize subsequent ResVault releases or imply drop-in compatibility.
</td>
</tr>
</table>

![*Figure 6: ResWallet's end-to-end architecture for identity creation, encrypted key storage, challenge-based authentication, and cryptographic authorization.*](./assets/images/ResFinance/6-ResWallet-Flow.png)

**Wallet Creation:** ResWallet generates or imports a 32-byte seed, derives an Ed25519 keypair, and constructs the wallet address from the last 20 bytes of `SHA-256(public_key)`. Argon2id derives a 256-bit encryption key from the user's password and a random salt, enabling AES-256-GCM encryption of the seed before it is persisted alongside public metadata in Chrome extension storage. No plaintext passwords, seeds, or derived keys are persisted. Unlocked signing material remains exclusively in extension memory and is cleared when the wallet locks, including after five minutes without trusted activity in a visible ResFinance tab, logout, suspension, or restart.

**Wallet Connection:** The React frontend retrieves public wallet status through an allowlisted content bridge. Selecting **Connect Wallet** sends the public key and address to FastAPI through `POST /api/v1/auth/challenges`. After validating the key-address relationship, the backend generates a five-minute authentication challenge and records its hash and public security context in ResilientDB. If unlocking is required, ResWallet derives the encryption key again and decrypts the seed locally without exposing it to the webpage or backend.

**Authentication and Authorization:** ResWallet displays the `auth.login` intent in its own approval popup and signs its canonical JSON representation using Ed25519 only after explicit user approval. FastAPI verifies the signature, identity, challenge, signed context, expiry, and nonce before issuing a wallet-scoped session with a memory-only opaque access token and an HttpOnly, SameSite=Strict refresh cookie. ResilientDB persists refresh-token hashes and append-only session markers; refresh rotates the token, logout revokes the session and locks the wallet, and application reload requires renewed approval. The same signing boundary protects `split.approve`, `credits.fund`, and `settlement.authorize`, while ordinary finance entries use the authenticated session.

### ResContract: Enforcing Shared Obligations & Settlement

[ResContract](https://beacon.resilientdb.com/docs/rescontract) provides smart contract tooling and execution within the ResilientDB ecosystem, enabling developers to compile, deploy, invoke, and query Solidity contracts. Our integration uses the [pinned Apache contract source](https://github.com/apache/incubator-resilientdb/tree/4de5cb43686276ace4307f44839a1de920ab524a/ecosystem/smart-contract/rescontract) and its direct native CLI.

We implemented [`ResFinanceSettlement.sol`](https://github.com/haseebshaik00/ResFinance/blob/main/blockchain/contracts/ResFinanceSettlement.sol) as the authoritative state machine for shared obligations and internal-credit settlements. The contract is compiled using Solidity 0.8.28 to produce Homestead-compatible bytecode and deployed through Apache's CLI. FastAPI obtains the contract address and gateway caller from a read-only deployment registry, while four private contract replicas and a client proxy operate on a network separate from the application's KV cluster.

![*Figure 7: ResContract workflow illustrating shared expense creation, debtor approval, internal-credit settlement, receipt verification, and synchronization of financial projections.*](./assets/images/ResFinance/7-ResContract-Flow.png)

- **Expense Creation and Obligation Approval:** The payer signs the exact expense split through ResWallet. FastAPI verifies the payer's identity, group membership, allocated shares, and current group version before invoking ResContract to create a `PENDING` obligation for each debtor. Each debtor independently approves or rejects their obligation, transitioning it to `OPEN` or `REJECTED`. Approved obligations appear as payables and receivables in the respective Finance projections, with the corresponding contract receipts attached.

- **Internal-Credit Settlement:** Debtors can fund internal credits and authorize partial or full settlements. ResContract validates the debtor's identity, settlement amount, obligation status, available credits, overpayment restrictions, and replay markers before updating balances. The contract supports six obligation states: `PENDING`, `OPEN`, `PARTIALLY_SETTLED`, `SETTLED`, `REJECTED`, and `CANCELLED`. Internal credits are non-redeemable accounting entries with no cash value.

- **Cryptographic Authorization and Trust Boundary:** FastAPI verifies Ed25519 signatures before invoking ResContract. The Solidity contract receives verified actor identifiers and intent/nonce hashes rather than independently verifying wallet signatures. The private gateway and restricted contract network form part of this authorization boundary. Group creation and membership are authenticated application events, whereas contract-affecting operations require explicit cryptographic signatures.

- **Contract Persistence and Restart Durability:** A compatibility patch to the pinned contract service introduces LevelDB persistence for account membership, runtime code, and selector mappings. Credit balances are stored as `logical_balance + 1`, allowing logical zero balances to remain represented by nonzero storage slots across restarts.

- **Settlement Confirmation and Reconciliation:** Settlement follows a request-confirmation saga across ResilientDB and ResContract. The backend appends a settlement request, executes the contract, verifies the resulting receipt and obligation state, and appends the confirmation alongside both Finance updates. If execution is interrupted after the contract commits, reconciliation workers recover the missing events idempotently using the stored request and existing receipt. Our local acceptance testing validated this recovery mechanism across interruptions and full-stack restarts without duplicating confirmations.

### From Forecasting Research to a Usable Scenario

#### Base Paper: MSPCIFormer and its Architecture

Our forecasting foundation is [*MSPCIFormer: A Multi-Scale Patching Channel-Independent Transformer for Cryptocurrency Price Forecasting*](https://doi.org/10.1111/exsy.70343), by Huali Zhao, Martin Crane, and Marija Bezbradica, published in *Expert Systems* in 2026. The study investigates how a Transformer can capture cryptocurrency price patterns at multiple temporal scales while limiting the influence of unstable cross-asset relationships.

**Research Motivation and Architectural Design**

- **Multi-Scale Patching:** Historical observations are segmented using different patch lengths, allowing the model to learn temporal patterns at more than one resolution.
- **Channel-Independent Processing:** Each asset series is encoded separately using shared model parameters, rather than explicitly mixing all assets at each encoding step.
- **Transformer Encoding:** Each patch representation passes through an encoder with multi-head self-attention and a feed-forward network to produce a scale-specific forecast.
- **Learnable Aggregation:** Trainable scale weights combine the individual forecasts into a final output. Once trained, the same aggregation weights are reused during inference.

![*Figure 8: MSPCIFormer architecture illustrating channel-independent multi-scale patching, Transformer encoding, and an aggregation layer with learnable weights.*](./assets/images/ResFinance/8-MSPCIFormer.jpg)

> Original architecture reproduced from Figure 2 of [Zhao, Crane, and Bezbradica (2026)](https://doi.org/10.1111/exsy.70343). <br> Source: [MSPCIFormer Architecture Diagram | Wiley](https://onlinelibrary.wiley.com/cms/asset/3ab3c31d-2efc-4ace-89f3-74e810a8743e/exsy70343-fig-0002-m.jpg). All credit belongs to the original authors and publisher.

**Experimental Design and Findings**

- **Dataset:** 1,728 aligned daily observations from Yahoo Finance, covering April 10, 2020 through January 1, 2025. The study uses eight cryptocurrency series (ADA, BNB, BTC, DOGE, ETH, SOL, TRX, and XRP), with BTC, ETH, and ADA as prediction targets.
- **Evaluation:** A five-day historical input setting is evaluated across 1, 3, 5, 7, and 15-day forecast horizons. The authors use a chronological 70/10/20 train/validation/test split and five expanding-window walk-forward folds.
- **Metrics:** The study evaluates statistical errors (`MAE`, `MSE`) alongside directional accuracy (`MDA`), Sharpe ratio, and maximum drawdown (`MDD`), distinguishing price accuracy from financial usefulness.
- **Findings:** The architecture is competitive at several shorter horizons, but performance varies across assets, horizons, and evaluation protocols. The authors identify adaptive scale selection as a direction for future research; their results do not establish consistently profitable trading.

**Our Adaptation of the Base Architecture**

We implemented a clean-room three-asset adaptation rather than an exact reproduction of the published model or a copy of the authors' code. Our implementation takes completed daily BTC, ETH, and SOL prices and directly predicts all seven future daily prices for each asset. The local configuration uses a five-day input window, patch sizes of four and five, stride two, a 16-dimensional encoder, two attention heads, one Transformer layer, and dropout of `0.2`.

#### Our Novelty: Volatility-Adaptive Scale Aggregation (VASA) MSPCIFormer

The original adaptation learns global scale weights during training and reuses them across assets and input samples. Cryptocurrency markets, however, can alternate between relatively stable periods and episodes of heightened volatility. This motivated our research question: **Can recent asset-specific volatility improve forecasting by dynamically adjusting the contribution of each temporal scale?**

> We proposed Volatility-Adaptive Scale Aggregation (`VASA`), an extension to the original MSPCIFormer adaptation that preserves the multi-scale patching and Transformer architecture while modifying the aggregation mechanism.

**How VASA works**

- **Volatility Estimation:** Calculate recent volatility separately for each asset using historical observations available at the forecast origin. Candidate lookback windows of 7, 14, and 30 days are evaluated using validation data.
- **Adaptive Scale Logits:** A small neural network maps the volatility features to adjustments of the learned scale logits.
- **Dynamic Aggregation:** A `softmax` transformation converts the adjusted logits into normalized scale weights, allowing their contributions to vary by asset and input sample.
- **Forecast Generation:** The adaptive weights combine the same scale-specific predictions to generate a direct seven-day price forecast. The forecasting target remains unchanged, enabling a controlled comparison with the original adaptation.

**Experimental Protocol and Comparative Evaluation**

Our active experiment used 2,409 aligned daily observations from April 10, 2020 through November 13, 2026. Both implementations were evaluated under a common chronological protocol with seven-day embargoes, three expanding walk-forward folds, and random seeds `2025`, `2026`, and `2027`. Preprocessing was fitted exclusively on the training data. Model selection used validation `MAPE`, while the final holdout remained untouched until reporting.

<table style="display: table !important; width: 100% !important; min-width: 100%; table-layout: fixed; border-collapse: collapse;">
  <thead>
    <tr>
      <th style="width: 40%; text-align: left;">Held-out measure</th>
      <th style="width: 30%; text-align: right;">Original MSPCIFormer adaptation</th>
      <th style="width: 30%; text-align: right;">VASA-MSPCIFormer</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>BTC Day-7 price MAE</td>
      <td style="text-align: right;">$3,582.00</td>
      <td style="text-align: right;">$3,596.83</td>
    </tr>
    <tr>
      <td>ETH Day-7 price MAE</td>
      <td style="text-align: right;">$173.89</td>
      <td style="text-align: right;">$174.64</td>
    </tr>
    <tr>
      <td>SOL Day-7 price MAE</td>
      <td style="text-align: right;">$9.0293</td>
      <td style="text-align: right;">$9.0792</td>
    </tr>
    <tr>
      <td>Seven-day return MAE</td>
      <td style="text-align: right;">5.8541%</td>
      <td style="text-align: right;">5.8824%</td>
    </tr>
    <tr>
      <td>Directional accuracy</td>
      <td style="text-align: right;">50.46%</td>
      <td style="text-align: right;">49.60%</td>
    </tr>
    <tr>
      <td>All-horizon MAPE</td>
      <td style="text-align: right;"><strong>4.4252%</strong></td>
      <td style="text-align: right;">4.4619%</td>
    </tr>
  </tbody>
</table>

*These are ResFinance's [November 14, 2026 research results](https://github.com/haseebshaik00/ResFinance/blob/main/docs/research/mspciformer-vasa-phase1-v2.md), not the original paper's results or a measure of live performance.*

VASA did not demonstrate an improvement on the untouched holdout, and validation `MAPE` independently selected the original adaptation. We therefore deployed the **Original MSPCIFormer checkpoint** for the Crypto Intelligence dashboard and retained VASA as our evaluated research contribution. The findings are specific to these two implementations and the experimental protocol; they do not establish superiority over other forecasting methods. Directional accuracy close to 50% further highlights the limitations of using this forecast as a standalone investment signal.

#### Our Implementation: Forecasts, Portfolio Policy, and Daily Automation

ResFinance translates the selected forecasting model into a read-only portfolio scenario through a reproducible research pipeline, a risk-aware allocation policy, and automated market-data ingestion. Training and model comparison are separated from daily application operation.

![*Figure 9: ResFinance’s integrated research-to-portfolio allocation workflow, from offline model evaluation and ResilientDB-backed daily inference to risk-aware optimization, confidence-weighted blending, and final personalized portfolio allocation.*](./assets/images/ResFinance/9-Research-Flow.png)

**Research Pipeline and Checkpoint Inference**

- **Data Acquisition and Preprocessing:** Fetch completed daily BTC, ETH, and SOL `PriceUSD` observations from Coin Metrics, align them on UTC market dates, and apply the saved log-price preprocessing configuration.
- **Offline Training and Evaluation:** Train the original and VASA adaptations using the same chronological protocol, embargoes, seeds, and expanding walk-forward folds. Use validation performance to select the checkpoint and report the untouched holdout separately.
- **Reproducible Artifact Persistence:** Record dataset, code, configuration, dependency, environment, model, and artifact hashes, as well as seeds and chronological splits. Store the run manifest and encrypted checkpoint, preprocessing parameters, predictions, metrics, and figures in ResilientDB's encrypted blob repository.
- **Daily Data Refresh:** Validate and archive newly completed market observations in ResilientDB without retraining, comparing, or promoting models.
- **Verified Inference:** Restore the selected checkpoint and its preprocessing parameters, then generate the next seven daily point forecasts from eligible observations. The API preserves the actual data cutoff and forecast dates rather than representing stale forecasts as current.
- **Forecast Visualization:** The dashboard's Historical Error Range applies empirical `P10/P50/P90` held-out residual quantiles to the point forecast path. These historical error bands are not a validated 80% prediction interval and are not used as portfolio inputs.

**Risk-Aware Portfolio Allocation Workflow**

- **Price Prediction:** The selected MSPCIFormer checkpoint processes the five-day input window and generates seven daily price predictions for each of BTC, ETH, and SOL.
- **Expected Returns:** Convert each asset's Day-7 point forecast into an expected seven-day return using `μ = P₇ / P₀ − 1`, where `P₀` is the latest eligible observed price and `P₇` is the predicted Day-7 price.
- **Historical Market Risk:** Estimate Ledoit–Wolf covariance from 365 aligned daily returns and scale it by seven (`Σ₇ = 7 × CovLW`). This captures asset volatility and joint movement.
- **Mean–Variance Optimization:** Solve the long-only crypto-sleeve objective `maximize μᵀm − 5(mᵀΣ₇m)`, subject to nonnegative weights that sum to one. CVXPY tries `CLARABEL` first, then `SCS` on the same objective; solver failure produces an explicit error.
- **Model Confidence:** Derive a blending coefficient `c = √(D × E)` from held-out directional skill (`D`) and the predicted-signal-to-error component (`E`). The coefficient controls the forecast's influence on allocation; it is not a probability of accuracy or profit.
- **User Risk Profile:** Combine investment horizon, risk tolerance, and inverted liquidity needs to determine the saved risk profile. Each profile specifies a strategic allocation across BTC, ETH, SOL, and USD cash.
- **Weighted Blending:** Let `q` denote total crypto exposure, `s` the strategic weights normalized within the crypto sleeve, and `m` the optimizer's crypto-only weights. Compute `w_crypto = q × [(1 − c)s + cm]`. The cash weight remains fixed at `1 − q`.
- **Final Allocation:** Apply the blended weights to the entered capital and reconcile fractional cents using the largest-remainder method. The BTC, ETH, SOL, and USD amounts sum exactly to the entered capital. The dashboard presents a hypothetical scenario and does not execute trades.

The strategic targets associated with the saved risk questionnaire are:

<table style="display: table !important; width: 100% !important; min-width: 100%; table-layout: fixed; border-collapse: collapse;">
  <thead>
    <tr>
      <th style="width: 28%; text-align: left;">Risk profile</th>
      <th style="width: 18%; text-align: right;">BTC</th>
      <th style="width: 18%; text-align: right;">ETH</th>
      <th style="width: 18%; text-align: right;">SOL</th>
      <th style="width: 18%; text-align: right;">USD cash</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Conservative</td>
      <td style="text-align: right;">20%</td>
      <td style="text-align: right;">15%</td>
      <td style="text-align: right;">5%</td>
      <td style="text-align: right;">60%</td>
    </tr>
    <tr>
      <td>Balanced</td>
      <td style="text-align: right;">25%</td>
      <td style="text-align: right;">40%</td>
      <td style="text-align: right;">15%</td>
      <td style="text-align: right;">20%</td>
    </tr>
    <tr>
      <td>Growth</td>
      <td style="text-align: right;">30%</td>
      <td style="text-align: right;">35%</td>
      <td style="text-align: right;">25%</td>
      <td style="text-align: right;">10%</td>
    </tr>
  </tbody>
</table>

The strategic profile determines total crypto exposure and the USD cash reserve. Optimization and confidence-weighted blending refine only the BTC, ETH, and SOL composition within that exposure, preserving the user's selected risk profile.

**Daily Automation and Operational Safeguards**

- **Scheduled Ingestion:** GitHub Actions schedules a local macOS ARM64 self-hosted runner at **6:00 AM fixed PST**. The wrapper uses the previous PST calendar date as its cutoff and verifies that it corresponds to a completed UTC market day. Fixed PST does not shift with daylight saving time.
- **Immutable Observation archive:** Fetch and validate BTC, ETH, and SOL history through the cutoff, persist the observations in ResilientDB, and commit only a bounded dated ingestion receipt to the repository. Public market observations retain provider attribution and documented non-commercial research terms.
- **Inference-Only Operation:** The next forecast read restores the verified model and saved preprocessing parameters to generate forecasts from newer eligible observations; it does not perform training or model selection.
- **Catch-up and Failure Handling:** An optional macOS dispatcher checks same-day evidence and workflow runs before dispatching a missed ingestion. If data coverage is stale, the API reports the actual forecast dates and the reason for staleness.

The automation depends on runner availability, Docker services, provider access, and repository permissions. By separating offline research from daily market-data ingestion and inference, ResFinance maintains a traceable path from the selected research checkpoint to the final portfolio scenario without treating a statistical forecast as a guaranteed financial outcome.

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

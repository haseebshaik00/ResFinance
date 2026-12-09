<h1 align="center">ResFinance</h1>

<p align="center">
  Personal finance, shared expenses, and crypto research in one connected local experience.
</p>

<p align="center">
  <a href="blog/2026-12-04-ResFinance.md">Read the project story</a> ·
  <a href="docs/local-demo-runbook.md">Run the local demo</a> ·
  <a href="docs/ResFinance-Current-Status.md">See current status</a>
</p>

![ResFinance landing page showing ResWallet sign-in and the three dashboards](blog/assets/images/ResFinance/2-ResFinance-Landing-Page.png)

ResFinance brings **Personal Finance**, **Friends & Groups**, and **Crypto Intelligence** together through a React client, a FastAPI service, Apache ResilientDB, a custom ResWallet extension, and ResContract. Wallet-approved group obligations flow into the financial view; available savings then provides the default capital for read-only research scenarios.

## Explore the dashboards

### Personal Finance

Track income, expenses, budgets, recurring items, and available savings. Outstanding group receivables and payables remain in monthly savings projections from their due month until settled. Smart Savings Insights explains financial activity using evidence from the user's records.

![Personal Finance dashboard with savings, transactions, and budgets](blog/assets/images/ResFinance/10-Personal-Finance.png)

### Friends & Groups

Split shared expenses, approve obligations with ResWallet, and reconcile partial or full settlements through ResContract. Confirmed obligations and settlements update Personal Finance.

![Friends and Groups dashboard with balances and shared obligations](blog/assets/images/ResFinance/13-Bill-Split.png)

### Crypto Intelligence

Explore seven-day BTC, ETH, and SOL research forecasts, a wallet-scoped risk profile, and hypothetical allocations across those assets and USD cash. Scenario amounts can be changed without changing Finance records.

![Crypto Intelligence dashboard with market data and seven-day forecasts](blog/assets/images/ResFinance/16-Crypto-Intelligence.png)

## How the pieces connect

![ResFinance architecture showing the client, FastAPI, ResWallet, ResContract, ResilientDB, and research pipeline](blog/assets/images/ResFinance/3-ResFinance-Architecture.png)

1. **ResWallet** keeps seeds and private keys inside the extension and signs explicitly approved actions.
2. The **React client** calls the generated FastAPI REST client under `/api/v1`; the backend verifies signed intents and coordinates domain workflows.
3. **ResContract** is authoritative for group obligations and internal-credit settlement. Finance changes after confirmed contract state and receipts.
4. **Apache ResilientDB** is the sole persistent application and research store. Sensitive records are encrypted, and append-only events can rebuild financial projections.
5. The **MSPCIFormer adaptation** supports seven-day research forecasts and risk-aware, read-only allocation scenarios.

The [full project article](blog/2026-12-04-ResFinance.md) walks through the architecture, research, end-to-end journey, and additional screenshots. The same article is also available on [Medium](https://medium.com/@haseebshaik00/resfinance-57064e9a54ef).

## Run and verify locally

- [Local Demo Runbook](docs/local-demo-runbook.md) — bring up the local stack and walk through the product.
- [Local Operator Guide](docs/local-operator-guide.md) — operate, inspect, and troubleshoot the services.
- [Current Status](docs/ResFinance-Current-Status.md) — milestone evidence, readiness, and known limits.

## Scope

ResFinance is complete for its declared **local development and non-commercial research scope**. Cloud and production deployment remain on hold. V1 uses USD only, stores money as integer cents, and supports exactly `BTC | ETH | SOL` for crypto research. Group settlements use non-redeemable, non-monetary internal credits. ResFinance does not transfer fiat or cryptocurrency, execute trades, hold exchange assets, or provide investment advice; AI and scenario analysis are read-only.

## Repository map

| Path | What it contains |
| --- | --- |
| `client/` | React and TypeScript application |
| `reswallet/` | ResWallet browser extension |
| `server/` | FastAPI API, domain services, adapters, and workers |
| `blockchain/` | ResContract contracts, gateway adapter, and tests |
| `ml/` | Data, features, forecasting, evaluation, and portfolio optimization |
| `blog/` | Project article and its diagrams, branding, and screenshots |
| `docs/` | Product, architecture, milestone evidence, and development references |
| `tests/` | Contract, integration, and end-to-end tests |

## Documentation

**Product and architecture:** [Product Specification](docs/project-spec.md) · [Architecture and Implementation Plan](docs/architecture-implementation-plan.md) · [REST API Contract](docs/rest-api-contract.md) · [Security Contract](docs/security.md)

**Research:** [MSPCIFormer Research](docs/research/ResFinance-MSPCIFormer-Research.pdf) · [Research Flow](docs/research/ResFinance-Research-Flow.pdf) · [Provider Coverage and Terms](docs/provider-terms-review.md) · [Development References](docs/development-references.md)

**Project record:** [Canonical Milestone Convention](docs/milestones/milestones.md) · [Milestone Evidence](docs/milestones/) · [Repository Instructions](AGENTS.md)

## Contributors

- [Shaik Haseeb Ur Rahman](https://github.com/haseebshaik00)
- [Anish Kataria](https://github.com/AnishK10)

## License

See [LICENSE](LICENSE).

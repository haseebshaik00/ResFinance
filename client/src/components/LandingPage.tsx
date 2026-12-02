import {
  ChartNoAxesCombined,
  PiggyBank,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import type { AuthenticationState } from "../features/auth/useAuthentication";
import { AuthCard } from "./AuthCard";
import { GitHubLink } from "./GitHubLink";
import { MediumLink } from "./MediumLink";
import { ResFinanceEcosystem } from "./ResFinanceEcosystem";
import { ThemeToggle } from "./ThemeToggle";

interface LandingPageProps {
  state: AuthenticationState;
  message: string;
  walletAddress: string | null;
  actorAddress: string | null;
  onConnect(): void;
  onLogout(): void;
}

const FEATURES = [
  {
    title: "Personal Finance",
    tagline: "Track · Budget · Save",
    description:
      "Manage income, expenses, budgets, recurring transactions, and savings in one place.",
    icon: PiggyBank,
    className: "landing-feature-personal",
  },
  {
    title: "Friends & Groups",
    tagline: "Split · Share · Settle",
    description:
      "Simplify shared expenses, track balances, and settle obligations through smart contracts.",
    icon: UsersRound,
    className: "landing-feature-groups",
  },
  {
    title: "Crypto Intelligence",
    tagline: "Forecast · Analyze · Allocate",
    description:
      "Explore AI-powered seven-day cryptocurrency forecasts and risk-aware portfolio allocations.",
    icon: ChartNoAxesCombined,
    className: "landing-feature-crypto",
  },
] as const;

const TECHNOLOGIES = [
  {
    name: "Apache ResilientDB",
    href: "https://resilientdb.apache.org/",
  },
  {
    name: "ResWallet",
    href: "https://github.com/haseebshaik00/ResFinance/tree/main/reswallet",
  },
  {
    name: "ResContract",
    href: "https://blog.expolab.org/2024/07/16/SmartContractsCLI.html",
  },
  {
    name: "MSPCIFormer",
    href: "https://onlinelibrary.wiley.com/doi/10.1111/exsy.70343",
  },
] as const;

export function LandingPage({
  state,
  message,
  walletAddress,
  actorAddress,
  onConnect,
  onLogout,
}: LandingPageProps) {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <a className="landing-brand" href="/" aria-label="ResFinance home">
          <span className="landing-brand-mark" aria-hidden="true">
            <img src="/ResFinance-logo.png" alt="" />
          </span>
          <span>ResFinance</span>
        </a>
        <nav className="landing-resources" aria-label="ResFinance resources">
          <MediumLink />
          <GitHubLink />
          <ThemeToggle />
        </nav>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero-copy">
          <div className="landing-identity">
            <img
              className="landing-hero-logo"
              src="/ResFinance-logo.png"
              alt=""
            />
            <h1 id="landing-title">Finance, reimagined!</h1>
          </div>
          <p className="landing-subtitle">
            Connect to ResWallet to access your encrypted Personal Finance,
            Friends & Groups, and Crypto Intelligence dashboards.
          </p>
          <div className="landing-auth">
            <AuthCard
              state={state}
              message={message}
              walletAddress={walletAddress}
              actorAddress={actorAddress}
              onConnect={onConnect}
              onLogout={onLogout}
            />
          </div>
          <p className="landing-security">
            <ShieldCheck aria-hidden="true" />
            <span>Secure · Encrypted · Decentralized</span>
          </p>
        </div>

        <div className="landing-hero-visual">
          <ResFinanceEcosystem />
        </div>
      </section>

      <section className="landing-features" aria-labelledby="features-title">
        <h2 id="features-title" className="visually-hidden">
          ResFinance capabilities
        </h2>
        {FEATURES.map(
          ({ title, tagline, description, icon: Icon, className }) => (
            <article
              className={`landing-feature-card ${className}`}
              key={title}
            >
              <span className="landing-feature-icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p className="landing-feature-tagline">{tagline}</p>
                <p className="landing-feature-description">{description}</p>
              </div>
            </article>
          ),
        )}
      </section>

      <footer className="landing-footer">
        <div className="landing-powered">
          <p>Powered by</p>
          <ul aria-label="ResFinance technology stack">
            {TECHNOLOGIES.map(({ name, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="landing-credits">
          Designed &amp; Engineered by{` `}
          <a
            href="https://github.com/haseebshaik00"
            target="_blank"
            rel="noreferrer"
          >
            Haseeb
          </a>
          {` `}
          &amp;{` `}
          <a
            href="https://github.com/AnishK10"
            target="_blank"
            rel="noreferrer"
          >
            Anish
          </a>
          {` `}
          <span aria-hidden="true">|</span> © 2026 ResFinance.{` `}
          <a
            href="https://github.com/haseebshaik00/ResFinance/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
          >
            MIT License
          </a>
          .
        </p>
      </footer>
    </div>
  );
}

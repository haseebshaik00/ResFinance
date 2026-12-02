import type { ReactNode } from "react";

import type { AuthenticationState } from "../features/auth/useAuthentication";
import { GitHubLink } from "./GitHubLink";
import { MediumLink } from "./MediumLink";
import { ThemeToggle } from "./ThemeToggle";

interface AuthCardProps {
  state: AuthenticationState;
  message: string;
  walletAddress: string | null;
  actorAddress: string | null;
  children?: ReactNode;
  actions?: ReactNode;
  onConnect(): void;
  onLogout(): void;
}

export function AuthCard({
  state,
  message,
  walletAddress,
  actorAddress,
  children,
  actions,
  onConnect,
  onLogout,
}: AuthCardProps) {
  const authenticated = state === "authenticated" && actorAddress !== null;
  const busy =
    state === "checking" ||
    state === "locked" ||
    state === "pending" ||
    state === "signing-in";
  return (
    <section className="auth-card" data-state={state} aria-live="polite">
      <div className="auth-session">
        <img
          className="auth-brand-logo"
          src={authenticated ? "/ResFinance-logo.png" : "/ResWallet-logo.png"}
          alt=""
          aria-hidden="true"
        />
        <div className="auth-session-copy">
          <p className="auth-kicker">Wallet authentication</p>
          <h2>
            {authenticated ? (
              <button
                className="auth-brand-link"
                type="button"
                onClick={onLogout}
                title="Log out and return to the ResFinance welcome screen"
              >
                ResFinance
              </button>
            ) : (
              "Connect ResWallet"
            )}
          </h2>
          <p className="auth-message">
            {!authenticated && (
              <span className="auth-status-bulb" aria-hidden="true">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 2.5a5 5 0 0 0-2.8 9.15c.58.4.8.97.8 1.52V14h4v-.83c0-.55.23-1.12.8-1.52A5 5 0 0 0 10 2.5Z" />
                  <path d="M8.5 17h3M8 14h4" />
                </svg>
              </span>
            )}
            <span>{message}</span>
          </p>
          {(actorAddress ?? walletAddress) !== null && (
            <p className="wallet-identity">
              <span>Your Wallet Address:</span>
              {` `}
              <code className="wallet-address">
                {actorAddress ?? walletAddress}
              </code>
            </p>
          )}
        </div>
      </div>
      {authenticated && children}
      {authenticated ? (
        <div className="auth-actions">
          <MediumLink />
          <GitHubLink />
          <ThemeToggle />
          {actions}
          <button
            className="auth-button secondary logout-button"
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
          >
            <svg
              className="auth-action-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="auth-connect-controls">
          <button
            className="auth-button"
            type="button"
            onClick={onConnect}
            disabled={busy || walletAddress === null}
          >
            {state === "signing-in"
              ? "Signing in…"
              : state === "pending"
                ? "Waiting for approval…"
                : "Connect Wallet"}
          </button>
          <div className="auth-help">
            <button
              className="auth-help-button"
              type="button"
              aria-label="How to connect ResWallet"
              aria-describedby="reswallet-login-help"
            >
              <svg
                className="auth-help-icon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5" />
                <circle
                  cx="12"
                  cy="8"
                  r="0.85"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </button>
            <div
              className="auth-help-popover"
              id="reswallet-login-help"
              role="tooltip"
            >
              <strong>How to connect</strong>
              <ol>
                <li>
                  Install and enable the ResWallet extension for wallet
                  authentication.
                </li>
                <li>Open ResWallet extension &amp; unlock your wallet.</li>
                <li>
                  Return here, select <b>Connect Wallet</b>, then choose{` `}
                  <b>Approve &amp; Login</b>.
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import {
  ChartNoAxesCombined,
  FileCheck2,
  PiggyBank,
  UsersRound,
  Wallet,
} from "lucide-react";

const connections = [
  { id: "wallet", path: "M183 159 C202 169 223 178 245 190", duration: "2.8s" },
  {
    id: "contract",
    path: "M457 159 C438 169 417 178 395 190",
    duration: "2.8s",
  },
  {
    id: "finance",
    path: "M190 272 C200 272 208 272 218 272",
    duration: "1.6s",
  },
  { id: "crypto", path: "M450 272 C440 272 432 272 422 272", duration: "1.6s" },
  { id: "groups", path: "M320 397 C320 384 320 373 320 361", duration: "1.9s" },
] as const;

const orbitRings = [
  { rx: 130, ry: 104 },
  { rx: 185, ry: 150 },
  { rx: 240, ry: 196 },
  { rx: 295, ry: 242 },
] as const;

export function ResFinanceEcosystem() {
  return (
    <div className="ecosystem-visual">
      <div className="ecosystem-aura" />
      <svg
        className="ecosystem-svg"
        viewBox="0 0 640 540"
        role="img"
        aria-label="Conceptual ResFinance ecosystem connecting ResWallet, personal finance, friends and groups, ResContract, and Crypto Intelligence through ResilientDB"
      >
        <defs>
          <linearGradient id="ecosystem-core" x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0"
              stopColor="var(--landing-yellow)"
              stopOpacity="0.28"
            />
            <stop
              offset="1"
              stopColor="var(--landing-yellow)"
              stopOpacity="0.12"
            />
          </linearGradient>
          <linearGradient id="ecosystem-node" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--landing-card-strong)" />
            <stop offset="1" stopColor="var(--landing-card)" />
          </linearGradient>
          <filter
            id="ecosystem-glow"
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="ecosystem-orbits" aria-hidden="true">
          {orbitRings.map(({ rx, ry }) => (
            <ellipse
              className="ecosystem-orbit"
              cx="320"
              cy="269"
              rx={rx}
              ry={ry}
              key={rx}
            />
          ))}
        </g>

        <g className="ecosystem-paths">
          {connections.map(({ id, path }) => (
            <path className="ecosystem-path" d={path} key={id} />
          ))}
        </g>

        <g className="ecosystem-particles" filter="url(#ecosystem-glow)">
          {connections.map(({ id, path, duration }, index) => (
            <circle
              r="3"
              className={`ecosystem-particle ecosystem-particle-${id}`}
              key={id}
            >
              <animateMotion
                dur={duration}
                begin={`${-index * 0.45}s`}
                calcMode="paced"
                repeatCount="indefinite"
                path={path}
              />
              <animate
                attributeName="opacity"
                dur={duration}
                begin={`${-index * 0.45}s`}
                values="0;1;1;0"
                keyTimes="0;0.12;0.88;1"
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        <g className="ecosystem-node ecosystem-node-wallet">
          <rect x="43" y="31" width="180" height="128" rx="26" />
          <Wallet
            className="ecosystem-card-icon"
            x={101}
            y={47}
            width={64}
            height={64}
          />
          <text x="133" y="141">
            ResWallet
          </text>
        </g>

        <g className="ecosystem-node ecosystem-node-contract">
          <rect x="417" y="31" width="180" height="128" rx="26" />
          <FileCheck2
            className="ecosystem-card-icon"
            x={475}
            y={47}
            width={64}
            height={64}
          />
          <text x="507" y="141">
            ResContract
          </text>
        </g>

        <g className="ecosystem-node ecosystem-node-finance">
          <rect x="20" y="208" width="170" height="128" rx="26" />
          <PiggyBank
            className="ecosystem-card-icon"
            x={73}
            y={224}
            width={64}
            height={64}
          />
          <text x="105" y="318">
            Personal Finance
          </text>
        </g>

        <g className="ecosystem-node ecosystem-node-groups">
          <rect x="230" y="397" width="180" height="128" rx="26" />
          <UsersRound
            className="ecosystem-card-icon"
            x={288}
            y={413}
            width={64}
            height={64}
          />
          <text x="320" y="507">
            Friends &amp; Groups
          </text>
        </g>

        <g className="ecosystem-node ecosystem-node-crypto">
          <rect x="450" y="208" width="170" height="128" rx="26" />
          <ChartNoAxesCombined
            className="ecosystem-card-icon"
            x={503}
            y={224}
            width={64}
            height={64}
          />
          <text x="535" y="318">
            Crypto Intelligence
          </text>
        </g>

        <g className="ecosystem-core">
          <rect
            x="218"
            y="177"
            width="204"
            height="184"
            rx="38"
            fill="url(#ecosystem-core)"
          />
          <rect
            className="ecosystem-core-border"
            x="224"
            y="183"
            width="192"
            height="172"
            rx="33"
          />
          <g className="database-stack">
            <ellipse cx="320" cy="224" rx="49" ry="20" />
            <path d="M271 224v30c0 11 22 20 49 20s49-9 49-20v-30" />
            <path d="M271 254v30c0 11 22 20 49 20s49-9 49-20v-30" />
            <path d="M271 239c0 11 22 20 49 20s49-9 49-20" />
            <path d="M271 269c0 11 22 20 49 20s49-9 49-20" />
            <ellipse
              className="database-pulse"
              cx="320"
              cy="224"
              rx="62"
              ry="28"
            />
          </g>
          <text className="ecosystem-core-title" x="320" y="342">
            ResilientDB
          </text>
        </g>
      </svg>
    </div>
  );
}

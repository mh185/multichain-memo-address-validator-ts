# @mh185/multichain-memo-address-validator

Deterministic pre-flight Web3 address format and mandatory destination tag / memo validation across 46 blockchains for TypeScript, Deno, Node.js, and AI agent pipelines.

## Why Pre-Flight Validation Matters

Automated payout workers, cross-chain swap routers, and AI agents frequently fail on subtle multi-chain address edge cases that naive regular expressions miss:

- **EVM Chains (`eth`, `bsc`, `polygon`, `arbitrum`, `optimism`, `base`)**: 40-hex `0x` payloads requiring EIP-55 mixed-case checksum verification in production pipelines.
- **Bitcoin & UTXO Ledgers (`btc`)**: SegWit Bech32 (`bc1q...`), Taproot Bech32m (`bc1p...`), and legacy Base58Check (`1...` / `3...`) formats.
- **Solana (`sol`) & TRON (`trx`)**: Base58-encoded Ed25519 public keys (32–44 chars) versus TRON Base58Check addresses starting with `T` (34 chars).
- **Polkadot (`dot`)**: SS58 Base58 addresses with network-specific prefix bytes and Blake2b-512 checksums.
- **Mandatory Destination Tag / Memo Chains (`xrp`, `xlm`, `ton`, `eos`, `atom`, `hbar`)**: Sending funds to centralized exchange or custodian deposit addresses without a Destination Tag, Memo, or Comment results in silent fund loss or manual recovery delays.

## Installation

```bash
# Node.js / npm
npx jsr add @mh185/multichain-memo-address-validator

# Deno
deno add jsr:@mh185/multichain-memo-address-validator
```

## Usage

```ts
import { validateAddress } from "@mh185/multichain-memo-address-validator";

const ethCheck = validateAddress("eth", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");
// { valid: true, chain: "eth", requiresMemo: false }

const xrpMissingTag = validateAddress("xrp", "rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh");
// { valid: false, chain: "xrp", requiresMemo: true, reason: "XRP requires a destination tag or memo for exchange deposits." }
```

## Full 46-Chain Checksum & MCP Server Integration

For full cryptographic checksum verification (EIP-55 Keccak-256, Bech32/Bech32m polymorphism, SS58 Blake2b-512, Base58Check double-SHA256) and non-custodial cross-chain routing inside LLM workflows, connect your agent to the production MCP server or web validator:

- [AllSwap Address Validator](https://allswap.io/tools/address-validator)
- [@allswapio/mcp-server](https://allswap.io/docs/mcp)
- [AllSwap API Docs](https://allswap.io/docs)
- [GitHub Repo](https://github.com/mh185/multichain-memo-address-validator-ts)

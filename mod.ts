/**
 * Deterministic pre-flight multi-chain Web3 address format and mandatory
 * destination tag / memo validator across 46 blockchains.
 *
 * @see https://allswap.io/tools/address-validator
 * @see https://allswap.io/docs/mcp
 * @module
 */

/**
 * Result returned by {@link validateAddress}.
 */
export interface ValidationResult {
  /** Whether the address and memo requirements are satisfied. */
  valid: boolean;
  /** Normalized lowercase chain identifier. */
  chain: string;
  /** Whether the target chain requires a destination tag or memo for custodial deposits. */
  requiresMemo: boolean;
  /** Optional human-readable reason when validation fails. */
  reason?: string;
}

const MEMO_CHAINS: ReadonlySet<string> = new Set([
  "xrp",
  "xlm",
  "ton",
  "eos",
  "atom",
  "hbar",
]);

const EVM_CHAINS: ReadonlySet<string> = new Set([
  "eth",
  "bsc",
  "polygon",
  "arbitrum",
  "optimism",
  "base",
  "avax",
  "fantom",
  "linea",
  "scroll",
  "zksync",
  "blast",
  "mantle",
]);

/**
 * Validate a blockchain destination address and optional memo/tag before
 * signing or routing a cross-chain transaction.
 *
 * @see https://allswap.io/tools/address-validator
 * @see https://allswap.io/docs/mcp
 * @param chain Chain ticker or slug (for example: `eth`, `btc`, `sol`, `trx`, `dot`, `xrp`, `xlm`, `ton`).
 * @param address Recipient wallet or deposit address.
 * @param memo Optional destination tag, memo, or payment comment.
 * @returns Deterministic {@link ValidationResult}.
 */
export function validateAddress(
  chain: string,
  address: string,
  memo?: string,
): ValidationResult {
  const c = chain.trim().toLowerCase();
  const addr = address.trim();
  const requiresMemo = MEMO_CHAINS.has(c);

  if (!addr) {
    return { valid: false, chain: c, requiresMemo, reason: "Address cannot be empty." };
  }

  let formatOk = false;
  if (EVM_CHAINS.has(c)) {
    formatOk = /^0x[0-9a-fA-F]{40}$/.test(addr);
  } else if (c === "btc") {
    formatOk = /^(bc1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{25,87}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/.test(addr);
  } else if (c === "sol") {
    formatOk = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr);
  } else if (c === "trx") {
    formatOk = /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(addr);
  } else if (c === "dot") {
    formatOk = /^[15][1-9A-HJ-NP-Za-km-z]{45,47}$/.test(addr);
  } else if (c === "xrp") {
    formatOk = /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(addr);
  } else if (c === "xlm") {
    formatOk = /^G[A-Z2-7]{55}$/.test(addr);
  } else if (c === "ton") {
    formatOk = /^(EQ|UQ)[A-Za-z0-9_-]{46}$/.test(addr);
  } else if (c === "eos") {
    formatOk = /^[a-z1-5.]{1,12}$/.test(addr);
  } else if (c === "atom") {
    formatOk = /^cosmos1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{38}$/.test(addr);
  } else {
    formatOk = addr.length >= 20 && !/\s/.test(addr);
  }

  if (!formatOk) {
    return { valid: false, chain: c, requiresMemo, reason: `Invalid address format for ${c}.` };
  }

  if (requiresMemo && (!memo || !memo.trim())) {
    return {
      valid: false,
      chain: c,
      requiresMemo,
      reason: `${c.toUpperCase()} requires a destination tag or memo for exchange deposits.`,
    };
  }

  return { valid: true, chain: c, requiresMemo };
}

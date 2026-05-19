import  dotenv from 'dotenv';
dotenv.config();

export const env = process.env.NODE_ENV || "development";

export const port = process.env.PORT || "8080";

const rpcConfig = {
  host: process.env.RPC_HOST || "localhost",
  port: process.env.RPC_PORT || "8332",
};
if (process.env.hasOwnProperty("RPC_USER") && process.env.RPC_USER) {
  rpcConfig.username = process.env.RPC_USER;
}
if (process.env.hasOwnProperty("RPC_PASSWORD") && process.env.RPC_PASSWORD) {
  rpcConfig.password = process.env.RPC_PASSWORD;
}
if (process.env.hasOwnProperty("RPC_WALLET") && process.env.RPC_WALLET) {
  rpcConfig.wallet = process.env.RPC_WALLET;
}
export const rpc = rpcConfig;

export const eth = {
  endpoint: process.env.ETH_ENDPOINT,
  account: process.env.ETH_ACCOUNT,
  key: Buffer.from(process.env.ETH_PRIVKEY, "hex"),
  contract: process.env.ETH_CONTRACT_ADDRESS,
};

export const bsc = {
  endpoint: process.env.BSC_ENDPOINT,
  account: process.env.BSC_ACCOUNT,
  key: Buffer.from(process.env.BSC_PRIVKEY, "hex"),
  contract: process.env.BSC_CONTRACT_ADDRESS,
};

export const mongo = {
  url: process.env.DB_CONNECTION,
  database: process.env.DB_DATABASE || "wbgl_bridge",
};

export const confirmations = {
  bgl: parseInt(process.env.BGL_MIN_CONFIRMATIONS) || 3,
  eth: parseInt(process.env.ETH_MIN_CONFIRMATIONS) || 3,
  bsc: parseInt(process.env.BSC_MIN_CONFIRMATIONS) || 3,
};

export const feePercentage = process.env.FEE_PERCENTAGE || 1;

const pendingTxMaxChecksValue = parseInt(process.env.PENDING_TX_MAX_CHECKS);
export const pendingTxMaxChecks = Number.isFinite(pendingTxMaxChecksValue)
  ? pendingTxMaxChecksValue
  : 180;

export const nonces = {
  bsc: parseInt(process.env.BSC_NONCE) || 0,
  eth: parseInt(process.env.ETH__NONCE) || 0,
};

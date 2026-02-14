export interface Transaction {
  accessList: any[]; // can be refined later
  blockHash: string;
  blockNumber: string; // hex string
  chainId: string; // hex string
  from: string;
  gas: string; // hex string
  gasPrice: string | null; // null for some EIP-1559 txs
  hash: string;
  input: string;
  maxFeePerGas: string;
  maxPriorityFeePerGas: string;
  nonce: string;
  r: string;
  s: string;
  to: string | null; // null if contract creation
  transactionIndex: string;
  type: string; // "0x2"
  v: string;
  value: string; // hex string
  yParity: string;
}

export interface Block {
  baseFeePerGas: string; // hex
  difficulty: string; // hex
  extraData: string; // hex
  gasLimit: string; // hex
  gasUsed: string; // hex
  hash: string | null; // null if pending
  logsBloom: string | null; // 256 bytes, hex
  miner: string; // address (fee recipient)
  nonce: string | null; // null post-merge / pending
  number: string | null; // hex, null if pending
  parentHash: string; // 32 bytes hash
  receiptsRoot: string; // 32 bytes hash
  sha3Uncles: string; // 32 bytes hash
  size: string; // hex (bytes)
  stateRoot: string; // 32 bytes hash
  timestamp: string; // hex unix timestamp
  totalDifficulty: string; // hex
  transactions: string[]; // array of transaction hashes
  transactionsRoot: string; // 32 bytes hash
  uncles: string[]; // array of uncle hashes
}

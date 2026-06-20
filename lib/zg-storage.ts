import { Indexer, MemData } from '@0gfoundation/0g-storage-ts-sdk';
import { ethers } from 'ethers';
import os from 'os';
import path from 'path';
import fs from 'fs/promises';

const RPC_URL = 'https://evmrpc-testnet.0g.ai';
const INDEXER_RPC = 'https://indexer-storage-testnet-turbo.0g.ai';

function getZgConfig() {
  const privateKey = process.env.ZG_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('ZG_PRIVATE_KEY environment variable is not configured');
  }
  
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const signer = new ethers.Wallet(privateKey, provider);
  const indexer = new Indexer(INDEXER_RPC);
  
  return { signer, indexer };
}

/**
 * Resolves the active wallet address from ZG_PRIVATE_KEY, or falls back.
 */
export function getWalletAddress(): string {
  const privateKey = process.env.ZG_PRIVATE_KEY;
  if (!privateKey) {
    return '0x38369791360d59C0876011d74474919Ad37D9dd6';
  }
  try {
    const wallet = new ethers.Wallet(privateKey);
    return wallet.address;
  } catch (err) {
    return '0x38369791360d59C0876011d74474919Ad37D9dd6';
  }
}

/**
 * Calculates the Merkle Tree root hash of a string content locally.
 */
export async function calculateRootHash(content: string): Promise<string> {
  const data = new TextEncoder().encode(content);
  const memData = new MemData(data);
  const [tree, treeErr] = await memData.merkleTree();
  if (treeErr !== null || !tree) {
    throw new Error(`Failed to generate Merkle Tree: ${String(treeErr)}`);
  }
  return tree.rootHash();
}

/**
 * Uploads a string content to 0G Storage.
 * Retries up to 2 times on failure with backoff (total 3 attempts).
 */
export async function uploadToZG(content: string, filename?: string): Promise<string> {
  const data = new TextEncoder().encode(content);
  const memData = new MemData(data);
  
  // Calculate Merkle Tree rootHash
  const [tree, treeErr] = await memData.merkleTree();
  if (treeErr !== null || !tree) {
    throw new Error(`Failed to generate Merkle Tree: ${String(treeErr)}`);
  }
  const rootHash = tree.rootHash();
  
  const { signer, indexer } = getZgConfig();
  
  let attempts = 3;
  let delay = 1000;
  
  for (let i = 0; i < attempts; i++) {
    try {
      const [tx, uploadErr] = await indexer.upload(memData, RPC_URL, signer);
      if (uploadErr !== null) {
        throw new Error(String(uploadErr));
      }
      return rootHash;
    } catch (err: any) {
      console.warn(`0G Storage upload attempt ${i + 1} failed:`, err);
      if (i === attempts - 1) {
        throw new Error(`Failed to upload to 0G Storage after ${attempts} attempts. Error: ${err.message || err}`);
      }
      // Exponential backoff
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
  
  throw new Error('Upload failed.');
}

/**
 * Downloads content from 0G Storage using its rootHash.
 */
export async function downloadFromZG(rootHash: string): Promise<string> {
  const { indexer } = getZgConfig();
  const tempDir = os.tmpdir();
  const tempFilePath = path.join(tempDir, `zg-${rootHash}-${Date.now()}.tmp`);
  
  try {
    const err = await indexer.download(rootHash, tempFilePath, false);
    if (err !== null) {
      throw new Error(`Failed to download from 0G Storage: ${String(err)}`);
    }
    const content = await fs.readFile(tempFilePath, 'utf-8');
    return content;
  } finally {
    try {
      await fs.unlink(tempFilePath);
    } catch (unlinkErr) {
      // Ignore unlink error
    }
  }
}

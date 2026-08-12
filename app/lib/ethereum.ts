import { ethers } from "ethers";

export type EthereumProvider = ethers.Eip1193Provider & {
  on?(event: string, handler: (...args: unknown[]) => void): void;
  removeListener?(event: string, handler: (...args: unknown[]) => void): void;
  request?(args: { method: string; params?: unknown[] }): Promise<unknown>;
};

export function getEthereumProvider(): EthereumProvider | null {
  if (typeof window === "undefined") return null;

  const ethereum = (window as unknown as { ethereum?: EthereumProvider }).ethereum;
  return ethereum ?? null;
}

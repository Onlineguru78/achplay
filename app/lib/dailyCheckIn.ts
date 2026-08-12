import { ethers } from "ethers";
import { getEthereumProvider } from "./ethereum";

export const DAILY_CHECKIN_ADDRESS =
  "0xF72773706C41262334AbaCc337bDAF3e6568f5f8";

export const DAILY_CHECKIN_ABI = [
  "function dailyCheckIn()",
  "function getStreak(address user) view returns (uint256)",
  "function getLastCheckIn(address user) view returns (uint256)",
];

export async function checkIn() {
  const ethereum = getEthereumProvider();
  if (!ethereum) {
    throw new Error("MetaMask not found");
  }

  const provider = new ethers.BrowserProvider(ethereum);
  const signer = await provider.getSigner();

  const contract = new ethers.Contract(
    DAILY_CHECKIN_ADDRESS,
    DAILY_CHECKIN_ABI,
    signer,
  );

  const tx = await contract.dailyCheckIn();
  await tx.wait();

  return true;
}

export async function getStreak(address: string) {
  const ethereum = getEthereumProvider();
  if (!ethereum) return 0;

  const provider = new ethers.BrowserProvider(ethereum);

  const contract = new ethers.Contract(
    DAILY_CHECKIN_ADDRESS,
    DAILY_CHECKIN_ABI,
    provider,
  );

  return await contract.getStreak(address);
}

export async function getLastCheckIn(address: string) {
  const ethereum = getEthereumProvider();
  if (!ethereum) return 0;

  const provider = new ethers.BrowserProvider(ethereum);

  const contract = new ethers.Contract(
    DAILY_CHECKIN_ADDRESS,
    DAILY_CHECKIN_ABI,
    provider,
  );

  return await contract.getLastCheckIn(address);
}

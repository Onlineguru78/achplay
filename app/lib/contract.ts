import { ethers } from "ethers";
import { getEthereumProvider } from "./ethereum";

export const CONTRACT_ADDRESS =
  "0xa81d27605563Dce13FcdcFE8432cEc19504C26be";

export const ABI = [
  "function mintWinner(address,string)",
];

export async function mintWinnerNFT() {
  const ethereum = getEthereumProvider();
  if (!ethereum) {
    alert("MetaMask not found");
    return;
  }

  const provider = new ethers.BrowserProvider(ethereum);
  const signer = await provider.getSigner();

  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    ABI,
    signer,
  );

  const tx = await contract.mintWinner(
    await signer.getAddress(),
    "ipfs://bafybeihqyvk4hjrjajs2pkc2bt4dkbyuztadxrubs36iv2o2jk4zla7vxi",
  );

  await tx.wait();

  alert("🎉 NFT Minted Successfully!");
}

const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  const usdcAddress = "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8"; // USDC Sepolia
  const projectOwner = deployer.address;
  const platformWallet = deployer.address;
  const capitalRequired = ethers.utils.parseUnits("500", 6); // 500 USDC con 6 decimales

  const Crowdfund = await hre.ethers.getContractFactory("RealEstateCrowdfund");
  const contract = await Crowdfund.deploy(usdcAddress, projectOwner, platformWallet, capitalRequired);

  await contract.deployed();
  console.log("✅ Deployed at:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

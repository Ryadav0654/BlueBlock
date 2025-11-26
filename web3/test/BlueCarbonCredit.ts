import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("BlueCarbonCredit", function () {
  it("Should mint, buy, and retire credits", async function () {
    const [owner, ngo, buyer] = await ethers.getSigners();

    // Deploy contract
    const contract = await ethers.deployContract("BlueCarbonCredit");
    // const contract = await blueCarbonCredit.deplo();
    // await contract.waitForDeployment();

    // Mint credits for NGO (admin action)
    const tx = await contract
      .connect(owner)
      .mintCredits(ngo.address, 100, ethers.parseEther("0.01"), "ipfs://metadataHash");
    await tx.wait();

    // Check balance of marketplace (contract holds credits initially)
    expect(await contract.balanceOf(await contract.getAddress(), 1)).to.equal(100);

    // Buyer buys 10 credits
    const buyTx = await contract
      .connect(buyer)
      .buyCredits(1, 10, { value: ethers.parseEther("0.1") });
    await buyTx.wait();

    // Buyer should now have 10 credits
    expect(await contract.balanceOf(buyer.address, 1)).to.equal(10);

    // Buyer retires 5 credits
    const retireTx = await contract.connect(buyer).retireCredits(1, 5);
    await retireTx.wait();

    // Buyer balance should be 5 after retirement
    expect(await contract.balanceOf(buyer.address, 1)).to.equal(5);
  });
});

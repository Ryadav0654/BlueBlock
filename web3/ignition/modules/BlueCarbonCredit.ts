import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("BlueCarbonCreditModule", (m) => {
    const blueCarbonCredit = m.contract("BlueCarbonCredit");
    m.call(blueCarbonCredit, "mintCredits", []);

    return {blueCarbonCredit};
})
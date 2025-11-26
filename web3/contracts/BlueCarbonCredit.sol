
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BlueCarbonCredit
 * @dev ERC-1155 based marketplace for issuing, buying, and retiring carbon credits.
 * - Admin (owner) mints credits for approved NGO projects.
 * - Credits are listed in marketplace at a fixed price.
 * - Buyers purchase credits, and funds go directly to NGO wallets.
 * - Buyers can retire (burn) credits to prove carbon offset.
 */
contract BlueCarbonCredit is ERC1155, Ownable {
    uint256 public currentTokenId; // counter for assigning unique token IDs

    // Struct to store project details
    struct Project {
        address ngo;          // NGO wallet that owns the project
        uint256 pricePerCredit; // price of 1 credit (in wei, smallest ETH unit)
        bool active;          // whether the project is active/listed
    }

    // Mapping: tokenId -> Project details
    mapping(uint256 => Project) public projects;

    // Mapping: tokenId -> metadata URI (IPFS/Arweave JSON with project docs)
    mapping(uint256 => string) private _tokenURIs;

    /**
     * @dev Constructor initializes ERC1155 with empty URI.
     * Metadata will be set per tokenId.
     */
    constructor() ERC1155("") Ownable(msg.sender) {}

    /**
     * @notice Mint carbon credits after project approval by admin
     * @param ngo NGO wallet address
     * @param amount Number of carbon credits to issue
     * @param pricePerCredit Price per credit (in wei)
     * @param metadataUri Metadata URI (points to JSON with project details)
     * @return newId Token ID of the newly minted credits
     *
     * Flow:
     * - Admin calls this after verifying NGO project
     * - New tokenId is created
     * - All credits are minted to contract address (marketplace holds them)
     * - NGO can receive payments when buyers purchase
     */
    function mintCredits(
        address ngo,
        uint256 amount,
        uint256 pricePerCredit,
        string memory metadataUri
    ) external onlyOwner returns (uint256) {
        currentTokenId += 1; // increment token ID
        uint256 newId = currentTokenId;

        // Mint credits to the marketplace contract (not directly to NGO)
        _mint(address(this), newId, amount, "");

        // Save project details
        projects[newId] = Project(ngo, pricePerCredit, true);
        _tokenURIs[newId] = metadataUri;

        return newId;
    }

    /**
     * @notice Buyer purchases credits from the marketplace
     * @param id Token ID of the project
     * @param amount Number of credits to buy
     *
     * Flow:
     * - Buyer sends ETH (msg.value)
     * - Credits are transferred from marketplace to buyer
     * - Payment is forwarded directly to NGO wallet
     */
    function buyCredits(uint256 id, uint256 amount) external payable {
        Project memory proj = projects[id];
        require(proj.active, "Project not active");

        uint256 totalCost = proj.pricePerCredit * amount;
        require(msg.value >= totalCost, "Insufficient payment");

        // Transfer credits to buyer
        safeTransferFrom(address(this), msg.sender, id, amount, "");

        // Pay NGO directly
        payable(proj.ngo).transfer(totalCost);
    }

    /**
     * @notice Retire (burn) credits from buyer's balance
     * @param id Token ID of credits to retire
     * @param amount Number of credits to retire
     *
     * Flow:
     * - Buyer calls this after using credits to offset emissions
     * - Tokens are permanently burned (removed from circulation)
     * - Ensures transparency and prevents double-counting
     */
    function retireCredits(uint256 id, uint256 amount) external {
        _burn(msg.sender, id, amount);
    }

    /**
     * @notice Get metadata URI for a given tokenId
     * @param tokenId The ID of the token
     * @return URI string (e.g., IPFS link with JSON metadata)
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        return _tokenURIs[tokenId];
    }
}

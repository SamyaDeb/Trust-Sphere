// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CharityPlatform {
    address public admin = 0x74E36d4A7b33057e3928CE4bf4C8C53A93361C34;

    enum Status { Pending, Approved, Rejected }

    struct Charity {
        uint256 id;
        string name;
        string description;
        address organizer;
        uint256 totalRaised;
        Status status;
    }

    uint256 public charityCount = 0;
    mapping(uint256 => Charity) public charities;
    mapping(address => bool) public organizers;

    // Donations: charityId => donor address => amount
    mapping(uint256 => mapping(address => uint256)) public donations;

    event CharityRegistered(uint256 indexed charityId, address indexed organizer, string name);
    event CharityApproved(uint256 indexed charityId);
    event CharityRejected(uint256 indexed charityId);
    event DonationMade(uint256 indexed charityId, address indexed donor, uint256 amount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyOrganizer() {
        require(organizers[msg.sender], "Only organizers can perform this action");
        _;
    }

    // Register as Organizer
    function registerAsOrganizer() external {
        organizers[msg.sender] = true;
    }

    // Organizer registers a charity (pending admin approval)
    function registerCharity(string calldata _name, string calldata _description) external onlyOrganizer {
        charityCount++;
        charities[charityCount] = Charity(charityCount, _name, _description, msg.sender, 0, Status.Pending);
        emit CharityRegistered(charityCount, msg.sender, _name);
    }

    // Admin approves a charity
    function approveCharity(uint256 _charityId) external onlyAdmin {
        require(charities[_charityId].status == Status.Pending, "Charity not pending approval");
        charities[_charityId].status = Status.Approved;
        emit CharityApproved(_charityId);
    }

    // Admin rejects a charity
    function rejectCharity(uint256 _charityId) external onlyAdmin {
        require(charities[_charityId].status == Status.Pending, "Charity not pending approval");
        charities[_charityId].status = Status.Rejected;
        emit CharityRejected(_charityId);
    }

    // Donate to an approved charity
    function donateToCharity(uint256 _charityId) external payable {
        require(charities[_charityId].status == Status.Approved, "Charity not approved");
        require(msg.value > 0, "Donation must be greater than zero");

        charities[_charityId].totalRaised += msg.value;
        donations[_charityId][msg.sender] += msg.value;

        emit DonationMade(_charityId, msg.sender, msg.value);
    }

    // Get charity details by ID
    function getCharity(uint256 _charityId) external view returns (
        uint256 id,
        string memory name,
        string memory description,
        address organizer,
        uint256 totalRaised,
        Status status
    ) {
        Charity storage c = charities[_charityId];
        return (c.id, c.name, c.description, c.organizer, c.totalRaised, c.status);
    }

    // Get total number of charities
    function getCharityCount() external view returns (uint256) {
        return charityCount;
    }

    // Get donation amount by donor for a specific charity
    function getDonation(uint256 _charityId, address _donor) external view returns (uint256) {
        return donations[_charityId][_donor];
    }
}

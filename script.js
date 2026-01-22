const contractAddress = "0x271D4F4fF518bDc9732cF7ABd30e09E9646FCC97";
const abi = [
  {
    inputs: [],
    name: "deposit",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "_to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "_amount",
        type: "uint256",
      },
    ],
    name: "transfer",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "_amount",
        type: "uint256",
      },
    ],
    name: "withdrawl",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    name: "balances",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getBalance",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

const connectButton = document.getElementById("connectButton");
const balanceDisplay = document.getElementById("balanceDisplay");
const depositButton = document.getElementById("depositButton");
const transferButton = document.getElementById("transferButton");
const withdrawlButton = document.getElementById("withdrawlButton");

let provider, signer, contract;

connectButton.addEventListener("click", async () => {
  if (!window.ethereum) {
    alert("No wallet detected.");
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  contract = new ethers.Contract(contractAddress, abi, signer);

  connectButton.innerText = "Connected";

  let balance = await contract.getBalance();

  balanceDisplay.innerText = ethers.formatEther(balance);
});

depositButton.addEventListener("click", async () => {
  let amount = prompt("Enter amount");

  try {
    let deposit = await contract.deposit({
      value: ethers.parseEther(amount.toString()),
    });

    await deposit.wait();
    balanceDisplay.innerText = ethers.formatEther(await contract.getBalance());
  } catch (error) {
    alert("Deposit failed.");
  }
});

transferButton.addEventListener("click", async () => {
  let address = prompt("Enter address");
  let amount = prompt("Enter amount");

  try {
    let transfer = await contract.transfer(
      address,
      ethers.parseEther(amount.toString()),
    );

    await transfer.wait();
    balanceDisplay.innerText = ethers.formatEther(await contract.getBalance());
  } catch (error) {
    alert("Transfer failed.");
  }
});

withdrawlButton.addEventListener("click", async () => {
  let amount = prompt("Enter amount");

  try {
    let withdrawl = await contract.withdrawl(
      ethers.parseEther(amount.toString()),
    );

    await withdrawl.wait();
    balanceDisplay.innerText = ethers.formatEther(await contract.getBalance());
  } catch (error) {
    alert("Withdrawl failed.");
  }
});

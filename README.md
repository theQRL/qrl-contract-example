# QRL smart contract example

Deploys and calls a Hyperion token contract with [`@theqrl/web3`](https://www.npmjs.com/package/@theqrl/web3) 6.x and the [`@theqrl/hypc`](https://www.npmjs.com/package/@theqrl/hypc) 0.4 compiler. It needs Node.js 22.12 or newer and a node that uses 64-byte addresses and 512-bit storage keys.

## Step 1: Install the QRL node

It's recommended you follow the instructions here: [https://test-zond.theqrl.org/testnet/get-started](https://test-zond.theqrl.org/testnet/get-started)

## Step 2: Create a wallet & get some testnet QRL

Use the [wallet instructions](https://test-zond.theqrl.org/testnet/usage/web3-wallet) to create a wallet and note its address: `Q` followed by 128 hex characters.

You will now need some Testnet funds: see [getting testnet QRL](https://test-zond.theqrl.org/testnet/usage/getting-zond), or ask in the [QRL Discord](https://www.theqrl.org/discord).

## Step 3: Fill out config.json with preliminary information

Open up `config.json`, there you'll see:

```json
{
    "provider":"http://localhost:8545",
    "hexseed":"hexseed_here",
    "contract_address":"contract_address_here",
    "tx_required_confirmations": 2
}
```

As an overview:

1. **Provider**: The provider is the node that you send contract requests too. If you're running a local node, it can be changed to `http://localhost:8545/`
2. **Hexseed**: The ML-DSA-87 hexseed of the wallet you want to deploy from: 51 bytes, written as `0x` followed by 102 hex characters.
3. **Contract Address**: The contract address from your deployment step after running `1-deploy.js`
4. **Transaction confirmation blocks** This defines the number of blocks it requires until a transaction will be handled as confirmed.

Your wallet hexseed can be extracted from the node's keystore file using the tool at: [https://github.com/theQRL/hexseed-from-address](https://github.com/theQRL/hexseed-from-address) (version 2 or newer), e.g.

```bash
npm i -g @theqrl/hexseed-from-address
hexseed-from-address -p SecretPassword123 -a Q<128 hex characters> -d ~/.qrl/execution
```

Put the hexseed it prints in the `config.json` file in place of the `hexseed_here` placeholder.

```json
{
    "provider":"http://localhost:8545",
    "hexseed":"0x010000...",
    "contract_address":"contract_address_here",
    "tx_required_confirmations": 2
}
```

## Step 4: Install dependancies and deploy contract

If you haven't already, install [nvm (node version manager)](https://github.com/nvm-sh/nvm), then use `nvm use` (Node.js 22) and `npm install` to install the dependencies.

After that, deploy the smart contract

```
node 1-deploy.js
```

It prints the contract address as soon as the transaction is in a block, then one confirmation object per block (2 with the default config). Hashes are 64 bytes, and so are addresses:

```
Contract address  Q<128 hex characters>
{
  confirmations: 1n,
  receipt: {
    transactionHash: '0x<128 hex characters>',
    blockNumber: 9036n,
    contractAddress: 'Q<128 hex characters>',
    status: 1n,
    type: 2n,
    ...
  },
  latestBlockHash: '0x<128 hex characters>'
}
```

Take the contract address and put it in the `contract_address` section of `config.json`, which should now look something like this:

```json
{
    "provider":"http://localhost:8545",
    "hexseed":"0x010000...",
    "contract_address":"Q<128 hex characters>",
    "tx_required_confirmations": 2
}
```

## Step 5: Interact with the smart contract

Congratulations, you've deployed a smart contract! Now lets interact with it. 

You can do an onchain call, which transfers some of the token, by running `2-onchain-call.js`

```
node 2-onchain-call.js
```

and an offchain call, which reads a token balance without a transaction, by running `3-offchain-call.js`

```
node 3-offchain-call.js
```

`getcode.js` prints the deployed bytecode at `contract_address`.

## Step 6: Where to go from here

Right now we've just covered running and calling a smart contract to get everyone started. More detailed documentation is in development.

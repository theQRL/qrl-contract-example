const config = require("./config.json")
const contractCompiler = require("./contract-compiler")
const { Web3 } = require('@theqrl/web3')
const web3 = new Web3(new Web3.providers.HttpProvider(config.provider))

if(config.hexseed == "hexseed_here") {
    console.log("You need to enter an ML-DSA-87 hexseed for this to work.")
    process.exit(1)
}

if(config.contract_address == "contract_address_here") {
    console.log("You need to enter your contract address for this to work.")
    process.exit(1)
}

const acc = web3.qrl.accounts.seedToAccount(config.hexseed)
web3.qrl.wallet?.add(config.hexseed)
web3.qrl.transactionConfirmationBlocks = config.tx_required_confirmations

let reported

const receiverAccAddress = "QeC598BB467926a482f68ca6D1a640A90582d3964d310235C82656E37b365905d445C240Dd3c14A77Bff988e57443B1237740F381b72aa14C5FB65a3C2515080C"

const transferMyToken = async () => {
    console.log('Attempting to call the contract transfer method from account:', acc.address)

    let output = contractCompiler.GetCompilerOutput()

    const contractABI = output.contracts['MyToken.hyp']['MyToken'].abi
    const contractAddress = config.contract_address
    const contract = new web3.qrl.Contract(contractABI, contractAddress)

    const contractTransfer = contract.methods.transfer(receiverAccAddress, 10000)
    const estimatedGas = await contractTransfer.estimateGas({"from": acc.address})
    const txObj = {type: '0x2', gas: estimatedGas, from: acc.address, data: contractTransfer.encodeABI(), to: config.contract_address}

    await web3.qrl.sendTransaction(txObj, undefined, { checkRevertBeforeSending: true })
    .on('confirmation', console.log)
    .on('receipt', console.log)
    .on('error', (error) => {
        reported = error
        console.error(error)
    })
}

transferMyToken().catch((error) => {
    if(error !== reported) console.error(error)
    process.exitCode = 1
})

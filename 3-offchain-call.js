const config = require("./config.json")
const contractCompiler = require("./contract-compiler")
const { Web3 } = require('@theqrl/web3')
const web3 = new Web3(new Web3.providers.HttpProvider(config.provider))

if(config.contract_address == "contract_address_here") {
    console.log("You need to enter your contract address for this to work.")
    process.exit(1)
}

const accAddress = "QeC598BB467926a482f68ca6D1a640A90582d3964d310235C82656E37b365905d445C240Dd3c14A77Bff988e57443B1237740F381b72aa14C5FB65a3C2515080C"

const checkMyTokenBalance = async () => {
    console.log('Attempting to check MyToken balance for account:', accAddress)

    const output = contractCompiler.GetCompilerOutput()
    const contractABI = output.contracts['MyToken.hyp']['MyToken'].abi
    const contract = new web3.qrl.Contract(contractABI, config.contract_address)
    try {
        const result = await contract.methods.balanceOf(accAddress).call()
        console.log("Balance: " + result)
    } catch (error) {
        console.log(error)
    }
}

checkMyTokenBalance()

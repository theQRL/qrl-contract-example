const config = require("./config.json")
const { Web3 } = require('@theqrl/web3')
const web3 = new Web3(new Web3.providers.HttpProvider(config.provider))

if(config.contract_address == "contract_address_here") {
    console.log("You need to enter your contract address for this to work.")
    process.exit(1)
}

const getCode = async () => {
    try {
        console.log(await web3.qrl.getCode(config.contract_address))
    } catch (error) {
        console.log(error)
    }
}

getCode()

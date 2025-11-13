import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import Web3 from 'web3'

export const useEtherStore = defineStore('ether', () => {
  let web3 = <any>null

  const currentAccount = ref('')
  const isLogin = ref(false)

  async function checkLogin() {
    if (window.ethereum) {
      web3 = new Web3(window.ethereum)
      const accounts = await web3.eth.getAccounts()
      if (accounts.length > 0) {
        currentAccount.value = accounts[0]
        isLogin.value = true
      } else {
        isLogin.value = false
      }
    } else {
      isLogin.value = false
    }
  }

  async function connect() {
    try {
      web3 = new Web3(window.ethereum)
      // ask user permission to access his accounts
      await window.ethereum.request({ method: 'eth_requestAccounts' })
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x89' }], // switch to polygon
      })

      const accounts = await web3.eth.getAccounts()
      currentAccount.value = accounts[0]
    } catch (error) {
      console.error('Failed Connect' + error)
    }
  }

  async function getContract(web3: any) {
    const env = (import.meta as any)?.env?.MODE ?? process.env.NODE_ENV
    const basePath = env === 'development' ? './public' : './'
    const data = await fetch(`${basePath}/contracts/MyKisah.json`).then((res) => res.json()) // Ganti dengan compile json anda
    const contract = await new web3.eth.Contract(data.abi, '0xfa454deeec591c129a3a6f2251cf07308c4ffa46') // Ganti dengan alamat kontrak Anda
    return contract
  }

  async function getAccount(web3: any) {
    web3 = new Web3(window.ethereum)
    await window.ethereum.request({ method: 'eth_requestAccounts' })
    const accounts = await web3.eth.getAccounts();
    return accounts[0];
  }

  async function getWeb3(){
    return web3;
  }


  return { connect, currentAccount, checkLogin, isLogin, getContract, getAccount, getWeb3 }
})

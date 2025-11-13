<script setup lang="ts">
import { onMounted, ref, reactive, watch } from 'vue'
import { pickBy } from 'lodash'
import axios from 'axios'
import { useRouter } from 'vue-router'
import PostButton from './Home/PostButton.vue'
import { useEtherStore } from '@/stores/ether'

const router = useRouter()

const ether = useEtherStore()

const contract = ref<any>(null)

const data = ref<any>(null)

async function fetchData() {
  let web3 = await ether.getWeb3()
  contract.value = await ether.getContract(web3)

  data.value = await contract.value.methods.getKisahs().call()

  //sorting by id desc
  data.value = data.value.sort((a: any, b: any) => Number(b.id) - Number(a.id))
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="p-4">
    <div class="text-right">
      <PostButton @reset="() => router.go(0)"/>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-2" v-if="data">
      <div v-for="item in data">
        <div class="max-w-sm rounded overflow-hidden shadow-lg cursor-pointer">
          <img
            class="w-full max-h-[400px] object-center"
            :src="item.imgUrl ?? 'https://placehold.co/600x400'"
            :alt="item.imageUrl ?? 'Kisah Image'"
          />
          <div class="px-6 py-4">
            <div class="font-bold text-xl mb-2">{{ item.name }}</div>
            <div class="text-base mb-2">{{ item.city }}</div>
            <p class="text-gray-700 text-base">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

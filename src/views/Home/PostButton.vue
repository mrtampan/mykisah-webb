<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import { ref, reactive } from 'vue'
import { useEtherStore } from '@/stores/ether'

const emit = defineEmits<{
  (e: 'reset'): void
}>()

const ether = useEtherStore()

const open = ref(false)

const account = ref<any>(null)
const contract = ref<any>(null)

const form = reactive({
  name: '',
  desc: '',
  city: '',
  imageUrl: '',
})

async function onSubmit() {
  const web3 = await ether.getWeb3()
  account.value = await ether.getAccount(web3)
  contract.value = await ether.getContract(web3)

  const gasPrice = await web3.eth.getGasPrice()

  const estimatedGas = await contract.value.methods
    .addKisah(form.name, form.desc, form.city, form.imageUrl)
    .estimateGas({ from: account.value })

  await contract.value.methods
    .addKisah(form.name, form.desc, form.city, form.imageUrl)
    .send({ from: account.value, gas: estimatedGas, gasPrice: gasPrice })

  emit('reset')
  open.value = false
}
</script>

<template>
  <Dialog :open="open" @update:open="open = $event">
    <DialogTrigger as-child>
      <Button> Create Post </Button>
    </DialogTrigger>
    <DialogContent class="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Create Post</DialogTitle>
      </DialogHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="name" class="text-right"> Name </Label>
          <Input id="name" v-model="form.name" class="col-span-3" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="desc" class="text-right"> Desc </Label>
          <Textarea id="desc" v-model="form.desc" class="col-span-3" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="city" class="text-right"> City </Label>
          <Input id="city" v-model="form.city" class="col-span-3" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label for="desc" class="text-right"> Image Url </Label>
          <Textarea id="desc" v-model="form.imageUrl" class="col-span-3" />
        </div>
      </div>
      <DialogFooter>
        <Button @click="onSubmit()"> Save changes </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

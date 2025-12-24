<script setup>
import { articleGetListService } from '@/api/article.js'
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: [String, Number],
})
const emit = defineEmits(['update:modelValue'])

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const channelList = ref([])
const getChannelList = async () => {
  const res = await articleGetListService()
  channelList.value = res.data.data
}
getChannelList()
</script>
<template>
  <el-select style="width: 120px" v-model="model">
    <el-option
      v-for="item in channelList"
      :key="item.id"
      :label="item.cate_name"
      :value="item.id"
    ></el-option>
  </el-select>
</template>

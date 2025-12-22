<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/index.js'
const router = useRouter()
const route = useRoute()
console.log(router)
console.log(route)
const userStore = useUserStore()
</script>
<template>
  <div>
    <hr />
    <router-view></router-view>
    <hr />
    <hr />
    我是APP
    <el-button type="success" plain>Success</el-button>
    <el-button type="info" plain>Info</el-button>
    <p>{{ userStore.token }}</p>
    <el-button @click="userStore.setToken('cascas')">登录</el-button>
    <el-button @click="userStore.removeToken()">删除</el-button>
  </div>
</template>

<style scoped></style>

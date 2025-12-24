<template>
  <div class="user-profile">
    <div class="profile-card">
      <div class="avatar-section">
        <div class="basic-info">
          <!-- <h2 class="name">{{ displayName }}</h2> -->
          <!-- <p class="role" v-if="user.role">角色：{{ user.role }}</p> -->
        </div>
      </div>

      <div class="detail-section">
        <div class="row">
          <div class="label">用户名</div>
          <div class="value">{{ user.username || '暂无' }}</div>
        </div>
        <div class="row">
          <div class="label">昵称</div>
          <div class="value">{{ user.nickname || '暂无' }}</div>
        </div>
        <div class="row">
          <div class="label">邮箱</div>
          <div class="value">{{ user.email || '暂无' }}</div>
        </div>
        <div class="row">
          <div class="label">手机号</div>
          <div class="value">{{ user.mobile || '暂无' }}</div>
        </div>
        <div class="row">
          <div class="label">简介</div>
          <div class="value intro">{{ user.intro || '暂无个人简介' }}</div>
        </div>

        <div class="actions">
          <button class="btn primary" @click="onEditProfile">更换头像</button>
          <button class="btn" @click="onChangePassword">重置密码</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/modules/user.js'

const router = useRouter()
const userStore = useUserStore()
const user = userStore.user

onMounted(() => {
  if (!user || Object.keys(user).length === 0) {
    userStore.getUser().catch(() => {})
  }
})

function onEditProfile() {
  // 示例：跳转到头像编辑页面，或改为你需要的编辑路由
  router.push({ path: '/user/avatar' })
}

function onChangePassword() {
  // 跳转到修改密码页面
  router.push({ path: '/user/password' })
}
</script>

<style scoped lang="scss">
.user-profile {
  padding: 24px;
  display: flex;
  justify-content: center;
}

.profile-card {
  width: 900px;
  display: flex;
  gap: 24px;
  background: linear-gradient(180deg, #ffffff 0%, #fbfbff 100%);
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(35, 41, 67, 0.08);
  padding: 28px;
  align-items: flex-start;
}

.avatar-section {
  width: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-right: 1px solid rgba(0, 0, 0, 0.06);
  padding-right: 24px;
}

.avatar-wrap {
  position: relative;
  width: 160px;
  height: 160px;
  margin-bottom: 12px;
}

.avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #fff;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
}

.edit-avatar {
  position: absolute;
  right: 0;
  bottom: -6px;
  transform: translateY(50%);
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 12px;
  cursor: pointer;
}

.basic-info {
  text-align: center;
}

.detail-section {
  text-align: center;
}
.row {
  display: flex;
  padding: 12px 0;
  align-items: center;
  border-bottom: 1px dashed rgba(0, 0, 0, 0.04);
}
.label {
  width: 120px;
  color: #6b7280;
  font-weight: 600;
}
.value {
  color: #111827;
  flex: 1;
}
.intro {
  white-space: pre-wrap;
}

.actions {
  margin-top: 18px;
}
.btn {
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  background: #fff;
  cursor: pointer;
  margin-right: 8px;
}
.btn.primary {
  background: linear-gradient(90deg, #4f46e5, #06b6d4);
  color: #fff;
  border: none;
}

@media (max-width: 980px) {
  .profile-card {
    width: 100%;
    flex-direction: column;
    align-items: center;
  }
  .avatar-section {
    width: 100%;
    border-right: none;
    padding-right: 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    padding-bottom: 16px;
  }
  .detail-section {
    padding-left: 0;
    width: 100%;
  }
  .label {
    width: 100px;
  }
}
</style>

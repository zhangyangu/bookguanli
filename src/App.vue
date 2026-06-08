<script setup>
import { ref, computed } from 'vue'
import{useRoute,useRouter}from 'vue-router'
import {
  Document,Notebook,User,Tickets,Setting,Fold,Expand
}from'@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const isCollapse =ref(false)

const isLoginPage = computed(()=> route.name ==='login')

const menuItems =
  [
    { path: '/',      label: '首页',     icon: Document },
    { path: '/books',  label: '图书管理', icon: Notebook },
    { path: '/readers', label: '读者管理', icon: User },
    { path: '/loans',  label: '借还管理', icon: Tickets },
    { path: '/settings', label: '设置',   icon: Setting },
  ]

function handleMenuSelect(index){
  router.push(index)
}

</script>
<template>
  <!-- 登录页：整屏显示，不带侧边栏 -->
  <template v-if="route.name === 'login'">
    <router-view />
  </template>

  <!-- 其他页面：标准后台布局 -->
  <template v-else>
    <el-container class="layout-container">
      <el-aside :width="isCollapse ? '64px' : '220px'">
        <div style="height: 60px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 18px; font-weight: bold;">
          <span v-if="!isCollapse">图书管理系统</span>
          <span v-else>📚</span>
        </div>
        <el-menu
          :default-active="route.path"
          :collapse="isCollapse"
          @select="handleMenuSelect"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
        >
          <el-menu-item v-for="item in menuItems" :key="item.path" :index="item.path">
            <el-icon><component :is="item.icon" /></el-icon>
            <template #title>{{ item.label }}</template>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-container>
        <el-header>  
        <div style="display: flex; align-items: center; height: 100%;">
          <el-icon style="font-size: 20px; cursor: pointer;" @click="isCollapse = !isCollapse">
            <Fold v-if="!isCollapse" />
              <Expand v-else />
          </el-icon>
        </div>
        <div style="display: flex; align-items: center;">
          <el-dropdown>
            <span style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
              <el-icon><User /></el-icon>
               管理员
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="router.push('/settings')">个人设置</el-dropdown-item>
                <el-dropdown-item divided @click="router.push('/login')">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
        </el-header>
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </template>
</template>
<style scoped>
.layout-container {
  height: 100vh;
}
.el-aside {
  background-color: #304156;
  transition: width 0.3s;
  overflow: hidden;
}
.el-header {
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
.el-main {
  background-color: #f0f2f5;
  padding: 20px;
}
</style>
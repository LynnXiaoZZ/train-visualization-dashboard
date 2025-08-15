<template>
  <header class="logo-header">
    <img 
      :src="logoSrc" 
      alt="项目Logo" 
      class="logo-img"
      :style="logoStyle"
    >
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const logoSrc = ref(require('@/assets/广州天奕logo.jpg')); // 或使用 import logo from '@/assets/logo.png'
const logoStyle = ref({}); // 如果暂时不需要动态样式，可以留空对象

const handleResize = () => {
  // 可选：根据窗口大小调整 logoStyle
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.logo-header {
  width: 200px !important;
  height: 100px !important;
  background: transparent !important;
  display: flex;              /* 使用 flex 布局 */
  align-items: center;        /* 垂直居中 */
  justify-content: center;    /* 水平居中 */
  pointer-events: none;
  margin-right: 24px;
}

.logo-img {
  display: block !important;
  width: 180px !important;
  height: auto !important;
  border: 2px solid rgb(247, 249, 249) !important;
  pointer-events: auto; /* 图片本身可响应鼠标事件 */
}
</style>
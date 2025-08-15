<template>

  <nav class="nav-container">
    <div class="nav-options">
      <div 
        class="nav-item" 
        :class="{ active: currentTab === '综合工作' }" 
        @click="changeTab('综合工作')"
      >综合工作</div>
      <div 
        class="nav-item" 
        :class="{ active: currentTab === '数据分析' }" 
        @click="changeTab('数据分析')"
      >数据分析</div>
      <div 
        class="nav-item" 
        :class="{ active: currentTab === '项目管理' }" 
        @click="changeTab('项目管理')"
      >项目管理</div>
      <div 
        class="nav-item" 
        :class="{ active: currentTab === '团队协作' }" 
        @click="changeTab('团队协作')"
      >团队协作</div>
      <div 
        class="nav-item" 
        :class="{ active: currentTab === '系统设置' }" 
        @click="changeTab('系统设置')"
      >系统设置</div>
    </div>
  </nav>
</template>


<style scoped>
.nav-container {
  flex: 1;
  background: #0a0f2c;
  padding: 10px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 0; /* 去掉 margin-top */
}

/* 导航栏容器：全屏宽度，flex 居中对齐 */
.nav-container {
  width: 100%;
  background: #0a0f2c; /* 背景色与项目统一 */
  padding: 10px 0;
  display: flex; /* 关键：容器使用 flex */
  justify-content: center; /* 水平居中 */
}

/* 选项列表：flex 布局确保同一行，自动分配空间 */
.nav-options {
  display: flex; /* 关键：选项列表使用 flex */
  width: auto; /* 宽度由内容决定 */
}

/* 单个选项：强制等宽，文本居中 */
.nav-item {
  padding: 10px 0; /* 垂直内边距 */
  margin: 0 5px; /* 选项间间距 */
  cursor: pointer;
  color: #e0e0e0;
  text-align: center; /* 文本居中 */
  flex: 1; /* 关键：所有选项平分父容器宽度 */
  min-width: 80px; /* 最小宽度，防止内容过窄 */
  max-width: 150px; /* 最大宽度，防止内容过宽 */
}

/* 选中状态样式（保持原有的蓝色背景） */
.nav-item.active {
  background: #00a8ff;
  color: white;
  font-weight: bold;
  border-radius: 4px;
}



</style>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
const emit = defineEmits(['tab-change']);
const currentTab = ref('综合工作');

// 动态设置所有选项等宽
const setNavItemWidth = () => {
  nextTick(() => { // 确保 DOM 更新后执行
    const navItems = document.querySelectorAll('.nav-item');
    if (navItems.length === 0) return;

    // 计算最长选项的宽度
    let maxWidth = 0;
    navItems.forEach(item => {
      const width = item.offsetWidth; // 获取实际宽度
      if (width > maxWidth) maxWidth = width;
    });

    // 强制所有选项使用最大宽度
    navItems.forEach(item => {
      item.style.width = `${maxWidth}px`;
    });
  });
};

// 初始化时执行一次
onMounted(setNavItemWidth);

// 切换选项时重新计算宽度（如果内容变化）
const changeTab = (tabName) => {
  currentTab.value = tabName;
  emit('tab-change', tabName);
  setNavItemWidth(); // 内容变化后重新调整宽度
};
</script>
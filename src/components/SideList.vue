<template>
  <div class="sidebar">
    <div class="sidebar-title">列车列表</div>
    <!-- 每个车列项左侧添加train.svg图标 -->
    <div 
      class="sidebar-item" 
      v-for="train in trains" 
      :key="train.id"
      @click="selectTrain(train.id)"
    >
      <!-- 图标部分，src路径指向assets下的train.svg -->
  <!-- 图标大小适配字体，设置为16px更协调 -->
  <img src="@/assets/train.svg" class="sidebar-icon" alt="列车图标" />
      {{ train.name }}
    </div>
  </div>
</template>
 
<script setup>
import { defineEmits } from 'vue';
const emit = defineEmits(['train-select']);
 
// 列车数据（实际项目中从后端获取）
const trains = [
  { id: 1, name: '1号列车' },
  { id: 2, name: '2号列车' },
  { id: 3, name: '3号列车' },
  { id: 4, name: '4号列车' },
  { id: 5, name: '5号列车' },
  { id: 6, name: '6号列车' },
  { id: 7, name: '7号列车' },
  { id: 8, name: '8号列车' },
  { id: 9, name: '9号列车' },
  { id: 10, name: '10号列车' },

];
 
const selectTrain = (trainId) => {
  emit('train-select', trainId); // 向父组件发送列车ID
};
</script>

<style scoped>
/* 左侧栏容器（悬空效果） */
.sidebar {
  width: 240px;
  background: linear-gradient(180deg, #192a56 0%, #101a3a 100%);
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  padding: 15px 0;
  /* height: 100%;  // 删除这一行 */
  max-height: 90vh;         /* 新增：最大高度为视口90% */
  overflow-y: auto;         /* 新增：超出时可滚动 */
  transition: transform 0.3s ease;
}

/* 侧边栏项样式 */
.sidebar-item {
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent; /* 左侧指示器 */
}

/* 悬停效果 */
.sidebar-item:hover {
  background-color: rgba(0, 168, 255, 0.2);
  color: #00a8ff;
  border-left-color: #00a8ff; /* 左侧高亮边框 */
}

/* 选中状态（可通过动态class添加） */
.sidebar-item.active {
  background-color: rgba(0, 168, 255, 0.3);
  color: #00a8ff;
  font-weight: bold;
  border-left-color: #00a8ff;
}

/* 原有样式保持不变，新增标题样式 */
.sidebar-title { 
  padding: 15px 20px; 
  font-size: 20px; 
  color: #aaa; 
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

/* 图标样式，保证与文字对齐且美观 */
.sidebar-icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
}



</style>

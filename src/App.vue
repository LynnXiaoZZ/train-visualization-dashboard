<template>
  <header class="top-header">
    <LogoHeader />
    <NavigationBar @tab-change="handleTabChange" />
  </header>
  <main>
    <div id="app">
      <div class="main-content">
        <SideList @train-select="handleTrainSelect" />
        <div class="data-display-area">
          <component :is="currentContentComponent" />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import NavigationBar from './components/NavigationBar.vue';
import SideList from './components/SideList.vue';
import LogoHeader from './components/LogoHeader.vue';

const currentContentComponent = ref('TrainDashboard'); 
const selectedTrainId = ref(null);

const handleTabChange = (tab) => {
  selectedTrainId.value = null; 
  if (tab === '综合工作') currentContentComponent.value = 'TrainDashboard'; 
  if (tab === '数据分析') currentContentComponent.value = 'DataAnalysis'; 
}

const handleTrainSelect = (trainId) => {
  selectedTrainId.value = trainId; 
};
</script>

<style>
html, body, #app {
  width: 100vw;
  height: 100vh;
  overflow: hidden;   /* 禁止页面滚动 */
  margin: 0;
  padding: 0;
}
body {
  overscroll-behavior: none;  /* 防止触摸设备下拉回弹 */
}
.top-header {
  display: flex;
  align-items: center;
  background: #0a0f2c;
  padding: 0 40px;
}
#app { display: flex; flex-direction: column; height: 100vh; background: #0a0f2c; color: #e0e0e0; }
.main-content {
  display: flex;
  flex: 1;
  padding: 20px;
  gap: 20px;
  height: calc(100vh - 80px); /* 80px为header高度，按实际调整 */
  align-items: flex-start;
}
.data-display-area { flex: 2; padding: 20px; background: #0f1742; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
</style>

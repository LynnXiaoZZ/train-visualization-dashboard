<template>
  <div class="main-content">
    <div class="dashboard-content">
      <div class="dashboard-title">内容暂定XXX</div>
      <div class="dashboard-row">
        <div class="work-panel">
          <h2>综合工作面板</h2>
          <div>这里是综合工作区区域的测试文本内容</div>
          <div>当前在线列车：12列 | 正常运行率：98.5%</div>
          <TrainDevices :trainId="1" />
        </div>
        <div class="chart-panel">
          <LineChart />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import TrainDevices from './TrainDevices.vue'
import LineChart from './LineChart.vue'
</script>

<style scoped>
.main-content {
  padding-top: 10px;
  display: flex;
  justify-content: center;
  min-height: 100vh;
  background: transparent;
}
.dashboard-content {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  background: rgba(20, 25, 60, 0.95);
  border-radius: 16px;
  padding: 32px 32px 40px 32px;
  box-sizing: border-box;
}
.dashboard-title {
  font-size: 22px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 18px;
  text-align: center;
  letter-spacing: 2px;
}
.dashboard-row {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  justify-content: center;
}
.work-panel {
  flex: 1.2;
  min-width: 340px;
}
.chart-panel {
  flex: 1;
  min-width: 380px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
</style>
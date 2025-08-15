<template>
  <div ref="chartRef" class="line-chart"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)

onMounted(() => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    title: { text: '设备运行趋势（虚拟数据）' },
    tooltip: {},
    xAxis: { data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
    yAxis: {},
    series: [{
      name: '运行率',
      type: 'line',
      data: [98, 97, 99, 96, 98, 97, 99]
    }]
  })
})
</script>

<style scoped>
.line-chart {
  width: 400px;
  height: 300px;
  background: #181e3a;
  border-radius: 8px;
}
</style>
<template>
  <div class="content-container">
    <h2>{{ props.trainId }}号列车设备情况</h2>
    <table class="devices-table">
      <thead>
        <tr>
          <th>设备名称</th>
          <th>设备状态</th>
          <th>维护时间</th>
          <th>负责人</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="device in devices" :key="device.id">
          <td>{{ device.name }}</td>
          <td :class="device.status === '正常' ? 'status-normal' : 'status-error'">
            {{ device.status }}
          </td>
          <td>{{ device.maintainTime }}</td>
          <td>{{ device.manager }}</td>
        </tr>
      </tbody>
    </table>
    <!-- 这里不要再递归调用自己了 -->
    <!-- <div class="train-devices-wrapper">
      <TrainDevices :trainId="1" />
    </div> -->
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
const props = defineProps(['trainId']);
const devices = ref([]);

// 模拟从后端获取数据（实际项目替换为真实接口）
onMounted(() => {
  fetch(`/api/trains/${props.trainId}/devices`)
    .then(res => res.json())
    .then(data => {
      devices.value = data;
    })
    .catch(() => {
      // 模拟数据
      devices.value = [
        { id: 1, name: '牵引电机', status: '正常', maintainTime: '2025-08-01', manager: '张三' },
        { id: 2, name: '制动系统', status: '正常', maintainTime: '2025-07-20', manager: '李四' },
        { id: 3, name: '空调系统', status: '故障', maintainTime: '2025-08-04', manager: '王五' },
      ];
    });
});
</script>

<style scoped>
.devices-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.1); }
.status-normal { color: #4CAF50; }
.status-error { color: #F44336; }
.train-devices-wrapper {
  margin-top: 24px;
}
</style>
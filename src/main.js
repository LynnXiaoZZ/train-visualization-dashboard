// 只保留一次导入和应用创建
import { createApp } from 'vue';
import App from './App.vue';
// 导入内容组件
import TrainDashboard from './components/content/TrainDashboard.vue';
import DataAnalysis from './components/content/DataAnalysis.vue';
import TrainDevices from './components/content/TrainDevices.vue';

const app = createApp(App);
// 注册全局组件
app.component('TrainDashboard', TrainDashboard);
app.component('DataAnalysis', DataAnalysis);
app.component('TrainDevices', TrainDevices);

// 只调用一次 mount
app.mount('#app');
module.exports = {
  root: true,
  env: {
    node: true,
    'vue/setup-compiler-macros': true,
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
  ],
  rules: {
    // 关闭组件多词命名检查（如果不想重命名组件，可选）
    // 'vue/multi-word-component-names': 'off',
  },
  globals: {
    las: 'readonly'
  }
};
<template>
    <div class="calculator-container">
      <el-tabs v-model="activeTab" class="calculator-tabs">
       
       
        <!-- <el-tab-pane label="异常" name="YCprint">
          <printYc />
        </el-tab-pane> -->
        <!-- <el-tab-pane label="建单" name="setOrder">
          <setOrder />
        </el-tab-pane> -->
        <el-tab-pane label="入库" name="RKprint">
          <printRk />
        </el-tab-pane>
        <el-tab-pane label="次单" name="CKprint">
          <printCk />
        </el-tab-pane>
        <el-tab-pane label="到货" name="DHprint">
          <printDh />
        </el-tab-pane>
        
        <el-tab-pane label="抽检" name="QAprint">
          <printQa />
        </el-tab-pane>
        <el-tab-pane label="退货" name="THprint">
          <printTh/>
        </el-tab-pane>
         
         <el-tab-pane label="好春" name="HCprint">
          <print />
        </el-tab-pane>
      </el-tabs>
    </div>
  </template>
  
  <script setup>
    import { ref } from 'vue';

    import print from './print.vue';
    import printDh from './print-dh.vue';
    import printRk from './print-rk.vue'
    import printCk from './print-cd.vue'
    import printQa from './print-qa.vue'  
    import printTh from './print-th.vue';

    
    const activeTab = ref('RKprint');
  </script>
  
  <style scoped>

  .calculator-tabs {
    width: 100%;
    height: 100%;
    background-color: #f0f2f5;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  
  }

  
  :deep(.el-tabs__header) {
    margin-bottom: 15px;
  }
  
  :deep(.el-tabs__item) {
    font-size: 16px;
  }
  el-tab-pane{
    background-color: aqua;
    padding-left: 10%;
  }
  </style> 
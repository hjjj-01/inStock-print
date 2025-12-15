<template>
    <div class="box">
      <div v-if="route.path == '/th-add'">  
          <add></add>
      </div>
      <div v-if="route.path == '/th-verify'"> 
        <verify></verify>
      </div>
      <div v-if="route.path == '/th-print'"> 
        <print></print>
      </div>
      <div v-if="route.path == '/print-company'"> 
        <printCompany></printCompany>
      </div>
      <div v-if="route.path == '/print-orders'"> 
        <printOrders></printOrders>
      </div>
      <div class="btn-box" v-if="route.path == '/'">
        <el-button type="primary" @click="addClick">新增</el-button>
        <span></span>
        <el-button type="primary" @click="verifyClick">核对</el-button>
        <span></span>
        <el-button type="primary" @click="printClick">打印</el-button>
        <span></span>
        <el-button type="primary" @click="printCompanyClick">打印公司</el-button>
        <span></span>
        <el-button type="primary" @click="printOrdersClick">打印订单</el-button>
      </div>

    </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import add from './th/add.vue'
import verify from './th/verify.vue'
import print from './th/th-print.vue'
import printCompany from './th/print-company.vue'
import printOrders from './th/print-orders.vue'



import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter();

function addClick(){
    router.push('/th-add');
}
function verifyClick(){
    router.push('/th-verify');
}
function printClick(){
    router.push('/th-print');
}
function printCompanyClick(){
    router.push('/print-company');
}
function printOrdersClick(){
    router.push('/print-orders');
}

</script>

<style scoped>
    .btn-box{
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    .btn-box .el-button{
      margin-bottom: 20px;
    }
</style>

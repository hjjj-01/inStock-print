<template>
  <div>
    <div class="orderList" v-show="listShow">
        <el-button  @click="router.back()">返回</el-button>
        <div v-for="item in ordersList" class="order-item" @click="getOrderDetail(item)">
          <div>单号: {{item.backOrders}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;状态: {{item.complete}}</div>
          <div>厂家: {{item.companyName}}</div>
          <div>创建时间: {{item.createTime}}</div>
        </div>
    </div>
   
    <div v-show="Detail">
      <div id="box">
          <div>厂家</div>
          <div>
            {{orderDetail[0].companyName}}
          </div>
          <div>
              <span class="number">sku</span>
          </div>
          <div>
              <span>
                  <el-input v-model="sku" placeholder="请输入sku" @input="inputHandle()"></el-input>
              </span>
          </div>
                <el-button type="primary" @click="backinput() " :disabled="btnDisabled">撤回</el-button>
                <el-button type="primary" @click="commit()" :disabled="btnDisabled">提交</el-button>
                <el-button type="primary" @click="Detail = false; listShow = true;">返回</el-button>

      </div>
      <div>
          <el-table :data="orderDetail" style="width: 100%" border="" height="300px">
              <el-table-column prop="sku" label="sku" width="160px"></el-table-column>
              <el-table-column prop="skuNum" label="需求" width="60px"></el-table-column>
              <el-table-column prop="preNum" label="已扫描"></el-table-column>
          </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
    import { nextTick, ref,watch,computed,onMounted } from "vue";
    import { ElMessage } from "element-plus";
    import axios from "axios";
    import { useRouter } from 'vue-router';
    const router = useRouter();

    const ordersList = ref([]);
    const orderDetail = ref([
      {
        companyName:'',
        sku:'',
        skuNum:'',
      }
    ]);
    const Detail = ref(false);
    const listShow = ref(true);
    const btnDisabled = ref(true);

    onMounted(() => {
        getOrderList();
    })
    //获取订单列表
    const getOrderList = async () => {
        try {
            const res = await axios.get('http://134.175.18.3:8083/api/backgoods/getOrdersList');
            if (res.data.status === 200) {
                ordersList.value = res.data.data || [];
            } else {
                ElMessage.error(res.data.msg || "获取订单列表失败");
            }
        } catch (err) {
            console.error("获取订单列表失败:", err);
            ElMessage.error("获取订单列表失败",err);
        }
    }
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  //获取时间
    function getCurrentDateTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
  //获取详细信息
    const getOrderDetail = async (item) => {
        Detail.value = true;
        listShow.value = false;
        if(item.complete == "已复核"){
            btnDisabled.value = true;
        }else{
            btnDisabled.value = false;
        }
        try {
            const res = await axios.post('http://134.175.18.3:8083/api/backgoods/getOrderDetail',{
                    backOrders: item.backOrders,
            });
            if (res.data.status === 200) {
                // console.log(res.data.data);
                orderDetail.value = res.data.data.map(item => ({
                  ...item,
                  preNum: 0
                })) || [];
            } else {
                ElMessage.error(res.data.msg || "获取订单详情失败");
            }
        } catch (err) {
            console.error("获取订单详情失败:", err);
            ElMessage.error("获取订单详情失败",err);
        }
    }
    //输入sku
    const sku = ref('');
    const inputHandle = () => {
        // 获取并清理SKU值
        const skuValue = sku.value.trim();
        // 查找匹配的SKU并更新数量
        let updated = false;
        for (const item of orderDetail.value) {
            if (item && item.sku === skuValue && item.preNum < item.skuNum) {
                item.preNum += 1;
                updated = true;
                break; // 找到第一个匹配项后即可退出循环
            }
        }
        // 处理未找到的情况
        if (!updated) {
            ElMessage.error("输入的SKU不存在或已扫描完");
        }
        // 清空输入框，无论是否更新成功
        sku.value = "";
    }
    const commit = async () => {
        for(const item of orderDetail.value){
            if(item.preNum !== item.skuNum){
                ElMessage.error(`SKU ${item.sku} 需求数量 ${item.skuNum} 与扫描数量 ${item.preNum} 不一致`);
                return;
            }
        }
        try {
            const res = await axios.post('http://134.175.18.3:8083/api/backgoods/verify',{
                backOrders: orderDetail.value[0].backOrders,
            });
            if (res.data.code === 200) {
                ElMessage.success(res.data.msg || "提交成功");
                Detail.value = false; listShow.value = true
                getOrderList();
            } else {
                ElMessage.error(res.data.msg || "提交失败");
            }
        } catch (err) {
            console.error("提交失败:", err);
            ElMessage.error("提交失败",err);
        }
    }







</script>

<style scoped>
  .print-content {
    width: 450px;
    height: 450px;
    /* height: 330px; */
    background: #fff;
    border: 2px solid #4e4747;
  }
  #box{
      text-align: center;
  }
  /* #box > div{
      margin-top: 20px;
  } */
  #box .el-button{
      margin-top: 27px;
      padding: 5px;
  }
  .el-input{
      width: 100%;
  }
  .number{
      display: inline-block;
      width: 50%;
  }
  .number > .el-input{
      widows: 50%;
  }
  .orderList{
    height: 420px;
    overflow:auto;
    scrollbar-width: none;
  }
  .order-item{
      margin-top: 5px;
      margin: 4px;
      padding-left: 5px;
      padding-top: 2px;
      border-radius: 2px;
      font-size: 15px;
      border: 1px solid #4e4747;
      background-color: #ddddcf;
  }


</style>
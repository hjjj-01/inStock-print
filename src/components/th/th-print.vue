<template>
  <div>
    <div ref="printContent" class="print-content" v-show="false"> 
        <div style="font-size: 28px;width: 450px;text-align: center;margin-top: 1px;">{{ printDate }}</div>
            <div style=" float: left;width: 450px;font-size: 122px;margin-top: 8px;
                line-height: 65px;text-align: center;">{{ orderDetail[0].companyId }}
            </div>
            <!-- 码 -->
            <div style=" float: left;width: 450px;font-size: 52px;margin-top: 18px;
                line-height: 70px;text-align: center;">{{ orderDetail[0].companyName }}
            </div>
            <!-- 缩写 -->
            <div style=" float: left;width: 450px;font-size: 68px;margin-top:5px;
                line-height: 55px;text-align: center;">{{ orderDetail[0].companyShortEn }}
            </div>
            <!-- 总数 -->
            <div style="float:left; padding-top: 5px; width:450px;margin-top:2px;">  
              <div  style=" float: left;font-size: 60px;width:450px;text-align: center;">共{{ orderDetail[0].skuNum }}件</div>
            </div>
            <!-- 标签 -->
              <div style="font-size: 17px;width: 430px;text-align:right;padding-right: 10px">
                退货
              </div>
    </div>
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
          <div>编号:{{orderDetail[0].companyId}}</div>

          <div>厂家:</div>
          <div>
            {{orderDetail[0].companyName}}
          </div>
          <div>英文缩写: {{orderDetail[0].companyShortEn}}</div>

          <div>
          </div>
                <el-button type="primary" @click="print() ">打印</el-button>
                <el-button type="primary" @click="complete()" >完成</el-button>
                <el-button type="primary" @click="Detail = false; listShow = true;">返回</el-button>

      </div>
      <div>
            <el-table :data="orderDetail" style="width: 100%" border="" height="200px">
              <el-table-column prop="sku" label="sku"></el-table-column>
              <el-table-column prop="skuNum" label="需求数量"></el-table-column>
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
    const printContent = ref(null);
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
    const printDate = ref("")

    onMounted(() => {
        getOrderList();
    })
    //获取订单列表
    const getOrderList = async () => {
        try {
            const res = await axios.get('http://134.175.18.3:8083/api/backgoods/getOrdersList');
            if (res.data.status === 200) {
                ordersList.value = res.data.data.filter(item => item.complete == "已复核") || [];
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
        try {
            const res = await axios.post('http://134.175.18.3:8083/api/backgoods/getOrderDetail',{
                    backOrders: item.backOrders,
            });
            if (res.data.status === 200) {
                console.log(res.data.data);
                orderDetail.value = res.data.data|| [];
            } else {
                ElMessage.error(res.data.msg || "获取订单详情失败");
            }
        } catch (err) {
            console.error("获取订单详情失败:", err);
            ElMessage.error("获取订单详情失败",err);
        }
    }
    const print = async () => {
        printDate.value = getCurrentDateTime();
        await nextTick();
        window.electronAPI.sendPrintHTML(printContent.value.innerHTML);
        ElMessage.success("打印成功");
    }
    const complete = async () => {
        try {
            const res = await axios.post('http://134.175.18.3:8083/api/backgoods/backComplete',{
                    backOrders: orderDetail.value[0].backOrders,
            });
            if (res.data.status === 200) {
                router.back();
            } else {
                ElMessage.error(res.data.msg || "完结失败");
            }
        } catch (err) {
            console.error("完成失败:", err);
            ElMessage.error("完成失败",err);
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
  #box > div{
      font-size: 16px;
  }
  #box .el-button{
      margin-top: 7px;
      margin-bottom: 7px;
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
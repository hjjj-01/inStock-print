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
              <div  style=" float: left;font-size: 60px;width:450px;text-align: center;">共{{ inputNum }}件</div>
            </div>
            <!-- 标签 -->
              <div style="font-size: 17px;width: 430px;text-align:right;padding-right: 10px">
                退货
              </div>
    </div>

   
    <div >
      <div id="box">
          <div>
            <div>厂家:</div>
            <el-autocomplete v-model="orderDetail[0].companyName" placeholder="请输入厂家"
                :fetch-suggestions="queryCompany"
                clearable
                @select="handleSelect"
            ></el-autocomplete>
            <div>数量:</div>
            <el-input v-model="inputNum" placeholder="请输入数量"></el-input>
        </div>
                <el-button type="primary" @click="print() ">打印</el-button>
                <el-button type="primary" @click="router.back()">返回</el-button>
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
        companyId:'',
        companyShortEn:'',
      }
    ]);
    const inputNum = ref("");
    const companyData = ref([]);

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    function getCurrentDateTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
    const printDate = ref("")

    const print = async () => {
        printDate.value = getCurrentDateTime();
        await nextTick();
        ElMessage.success("打印成功");
        window.electronAPI.sendPrintHTML(printContent.value.innerHTML);
    }
      const getCompany = async () => {
      try {
          const res = await axios.get('http://134.175.18.3:8083/api/backgoods/checkCompany',
              {headers: {'Content-Type': 'application/json;charset=UTF-8'}}
          );
          companyData.value = res.data.data || [];
      } catch (err) {
          console.error('获取厂家数据失败:', err);
      }
  };
  
  // 用于el-autocomplete的查询函数
  const queryCompany = (queryString, callback) => {
      // 如果没有数据，先加载
      if (companyData.value.length === 0) {
          getCompany().then(() => {
              filterAndCallback(queryString, callback);
          });
      } else {
          filterAndCallback(queryString, callback);
      }
  };
  
  // 过滤并回调结果
  const filterAndCallback = (queryString, callback) => {
      const suggestions = companyData.value
          .filter(item => {
              // 根据companyName字段进行过滤
              return item && item.companyName && 
                     item.companyName.toLowerCase().includes(queryString.toLowerCase());
          })
          .map(item => ({
              // 设置value为companyName用于显示，同时保留原始数据
              value: item.companyName,
              companyId: item.companyId,
              ...item
          }));
      
      callback(suggestions);
  };
  
  // 处理选择事件
  const handleSelect = (item) => {
      orderDetail.value[0].companyName = item.value;
      orderDetail.value[0].companyId = item.companyId;
      orderDetail.value[0].companyShortEn = item.companyShortEn;
      // 打印选中项的companyId
      console.log('选中项的company:', orderDetail.value[0]);
  };
  
  // 组件挂载时获取数据
  onMounted(() => {
    getCompany();
  });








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
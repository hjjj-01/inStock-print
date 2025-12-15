<template>
  <div>

    <!-- <button type="primary" @click="router.back()" style="float: right;">×</button> -->
    <div id="box">
        <div>厂家</div>
        <div>
            <el-autocomplete v-model="commitData.company" placeholder="请输入厂家"
                :fetch-suggestions="queryCompany"
                @select="handleSelect"
                clearable
            ></el-autocomplete>
        </div>
        <div>
            <span class="number">sku</span>
        </div>
        <div>
            <span>
                <el-input v-model="sku" placeholder="请输入sku" @input="inputSkuList()"></el-input>
            </span>
            
        </div>
        

              <el-button type="primary" @click="backinput()">撤回</el-button>
              <el-button type="primary" @click="router.back()">返回</el-button>
              <el-button type="primary" @click="commit()">提交{{ AllNum }}件</el-button>
    </div>
    <div>
        <el-table :data="tableList" style="width: 100%" border="" height="300px">
            <el-table-column prop="sku" label="sku"></el-table-column>
            <el-table-column prop="skuNum" label="数量"></el-table-column>
        </el-table>
    </div>

  </div>
</template>

<script setup>
    import { nextTick, ref,watch,computed,onMounted } from "vue";
    import { ElMessage } from "element-plus";
    import axios from "axios";
    import { useRouter } from 'vue-router';

    const router = useRouter();

    const printContent2 = ref(null);
    const commitData = ref(
            {
                company:'',
                companyId:'',
            }
    )
    const remarks = ref([]);
    const sku = ref('');
    const skuList = ref([]);
    const AllNum = ref(0);
    const companyData = ref([]);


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

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const commit = async () => {
      // console.log(tableList.value);
      if (!commitData.value.company) {
        ElMessage.error("请选择厂家");
        return;
      }
      if (tableList.value.length === 0) {
        ElMessage.error("请添加商品");
        return;
      }
      
      axios.post('http://134.175.18.3:8083/api/backgoods/commitOrders',tableList.value,
              {headers:{'Content-Type': 'application/json'}}       
      )
      .then(res => {
        if (res.data.code === 200) {
          ElMessage.success("提交成功");
          skuList.value = [];
          AllNum.value = 0;
        } else {
          ElMessage.error(res.data.msg || "提交失败");
        }
      })
      .catch(err => {
        console.error("提交失败:", err);
        ElMessage.error("提交失败",err);
      });
  }

  
  const inputSkuList = () => {
      if (sku.value) {
        skuList.value.push({
            sku: sku.value.trim(),
            skuNum: 1,
            companyName: commitData.value.company,
            createTime: getCurrentDateTime(),
        });
        sku.value = "";
        AllNum.value = skuList.value.reduce((acc, cur) => acc + cur.skuNum, 0);
      }
  };
  const tableList = computed(() => {
    const tranfer = {};
    
    skuList.value.forEach(item => {
      if (tranfer[item.sku]) {
        // 如果SKU已存在，累加数量
        tranfer[item.sku].skuNum += item.skuNum;
      } else {
        // 如果SKU不存在，创建新条目
        tranfer[item.sku] = { ...item };
      }
    });
    
    return Object.values(tranfer);
  });
  //撤回上一个
  const backinput = () => {
    skuList.value.pop();
    AllNum.value = skuList.value.reduce((acc, cur) => acc + cur.skuNum, 0);
  }
  //获取厂家数据
  const getCompany = async () => {
      try {
          const res = await axios.get('http://134.175.18.3:8083/api/backgoods/checkCompany',
              {headers: {'Content-Type': 'application/json;charset=UTF-8'}}
          );
          companyData.value = res.data.data || [];
          // console.log('获取厂家数据成功:', companyData.value);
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
      commitData.value.company = item.value;
      commitData.value.companyId = item.companyId;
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
  /* #box > div{
      margin-top: 20px;
  } */
  .el-button{
      width: 100px;
      margin-top: 7px;
      padding: 2px;
      font-size: 14px;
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


</style>

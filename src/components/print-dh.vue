<template>
  <div>

    <div ref="printContent2" class="print-content" v-show="false"> 
          <div style="width: 205px;">
            <div  style="font-size: 45px;width: 460px;margin-bottom: 5px;float: left;text-align: center;">{{  commitData[0].date }}</div>
          </div>
          <div style="width: 205px;">
            <div  style="font-size: 65px;width: 460px;margin-bottom: 5px;float: left;text-align: center;">共{{ board }}板{{ box }}包</div>
          </div>
            
            <!-- 入仓码 -->
            <div style=" float: left;width: 450px;height: 70px;font-size: 92px;margin-top:25px;
                line-height: 75px;text-align: center;">{{ commitData[0].orders }}
            </div>
           
                
            <!-- 板数 -->
            <div  style="float: left;width: 450px;height: 90px;font-size: 28px;
                          line-height: 40px;margin-bottom: 5px;margin-top:55px;;">
              <div style="float:left;font-size:80px;text-align: center;width: 420px;margin-top:5px">{{ boardindex }}/{{ board }}</div>
              
              
            </div>
            
                
              <div style="font-size: 17px;width: 440px;text-align:right;margin-top: 10px;padding-right: 10px">
                到货
              </div>
            
    </div>
    <div id="box">
        <div>入仓码</div>
        <div>
            <el-input v-model="commitData[0].orders" placeholder="请输入 入仓码" ></el-input>
        </div>
        <div>
            <span class="number">板数</span>
            <span class="number">包数</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="board" placeholder="请输入板数" @input="validateNumber('board')"></el-input>
            </span>
            <span class="number">
                <el-input v-model="box" placeholder="请输入包数" @input="validateNumber('box')" ></el-input>
            </span>
            
        </div>
        
        <div>
          </div>
              <div>*几板打印几张*</div>

              <!-- <el-button type="primary" @click="Print">打印</el-button><br/> -->
              <!-- <el-button type="primary" @click="borardPrint">补打板贴</el-button> -->
              <el-button type="primary" @click="Print">打印</el-button>
    </div>

  </div>
</template>

<script setup>
    import { nextTick, ref,watch } from "vue";
    import { ElMessage } from "element-plus";

    const printContent = ref(null);
    const printContent2 = ref(null);
    const commitData = ref([
            {
                orders:'',
                number1:'',
                date:'',
            }
    ])
    const remarks = ref([]);
    const box = ref("");
    const board = ref("");
    const boardindex = ref(1);
    const boxindex = ref(1);
    const boxRemark = ref("");
    const boardRemark = ref("");
    const radiusOrder = ref("");
  watch(() => commitData.value[0].orders, (newVal, oldVal) => { 
      if (newVal !== oldVal) {
              boxindex.value = 1;
              board.value = '';
              box.value = '';
              remarks.value = [];
              boardRemark.value = '';
          }
   })

  //获取时间
  function getCurrentDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    // const hours = String(now.getHours()).padStart(2, '0');
    // const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  
  const Print = async () => {
    commitData.value[0].date = getCurrentDateTime();
    try{
     
      for (let i = 1; i <= board.value; i++) {
          boardindex.value = i;
          await nextTick();
          window.electronAPI.sendPrintHTML(printContent2.value.innerHTML);
          await delay(500);
      }
      
      ElMessage.success("打印成功");
    }catch(e){
      console.log(e);
    }
  };
  // 补打板贴
  // const borardPrint = async() => {
  //       commitData.value[0].date = getCurrentDateTime();
  //       boardRemark.value = remarks.value.join('/');
  //       try{
  //         await nextTick();
  //         window.electronAPI.sendPrintHTML(printContent2.value.innerHTML);
  //         ElMessage.success("打印成功");
  //       }catch(e){
  //         console.log(e);
  //       }
  // }
  // 箱数打印
  // const boxPrint = async () => {
  //   radiusOrder.value = commitData.value[0].orders.slice(-4);
  //   commitData.value[0].date = getCurrentDateTime();
  //   boxRemark.value = remarks.value.join('/');
  //   try{
  //         boxindex.value = box.value;
  //         await nextTick();
  //         window.electronAPI.sendPrintHTML(printContent2.value.innerHTML);
  //         ElMessage.success("打印成功");
  //   }catch(e){
  //     console.log(e);
  //   }
  // };
  
  //过滤非数字
  const validateNumber = (type) => {
    if (type === 'board') {
      board.value = board.value.replace(/[^\d]/g, '');
    } else {
      box.value = box.value.replace(/[^\d]/g, '');
    }
  };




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
      margin-top: 20px;
  }
  .el-button{
      margin-top: 25px;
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

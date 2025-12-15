<template>
  <div>
      <div ref="printContent" class="print-content" v-show="false"> 
            <div style="font-size: 22px;width: 450px;text-align:left;margin-top: 3px;padding-left: 10px">
                {{ commitData[0].date }}
            </div>
            <!-- 码 -->
            <div style=" float: left;width: 450px;height: 70px;font-size: 92px;margin-top:28px;
                line-height: 75px;text-align: center;">{{ commitData[0].orders }}
            </div>
            <!-- 板数 -->
            <div style="float:left; padding-top: 20px; width:450px;margin-top:22px;">  
              <div  style=" float: left;font-size: 80px;width:450px;text-align: center;">共{{ box }}件</div>
            </div>
            
            <div style="float:left; padding-top: 18px; width:450px">  
              <div  style=" display: flex;height: 110px;justify-content: center;width:450px;text-align: center;margin-top:10px;">
                <span style="font-size: 42px;">抽检人：{{ board }}</span>
              </div>
            </div>
            
              
              <div style="font-size: 17px;width: 430px;text-align:right;padding-right: 10px">
                抽检
              </div>
      </div>
      <div ref="printContent2" class="print-content" v-show="false"> 
            <div style="font-size: 22px;width: 450px;text-align:left;margin-top: 3px;padding-left: 10px">
                {{ commitData[0].date }}
            </div>
            <!-- 码 -->
            <div style=" float: left;width: 450px;height: 50px;font-size: 92px;margin-top:28px;
                line-height: 75px;text-align: center;">{{ commitData[0].orders }}
            </div>
            <!-- 件数 -->
            <div style="float:left; padding-top: 10px; width:450px;margin-top:22px;">  
              <div  style=" float: left;font-size: 80px;width:450px;text-align: center;">共{{ box }}件</div>
            </div>
            
            <div style="float:left; padding-top: 18px; width:450px">  
              <div  style=" display: flex;height: 60px;justify-content: center;width:450px;text-align: center;margin-top:5px;">
                <span style="font-size: 42px;">抽检人：{{ board }}</span>
              </div>
               <div  style=" display: flex;height: 72px;justify-content: center;width:450px;text-align: center;margin-top:10px;">
                  <span style="font-size: 72px;">加急!</span>
              </div>
            </div>
            
              
              <div style="font-size: 17px;width: 430px;text-align:right;padding-right: 10px">
                抽检
              </div>
      </div>

    <div id="box">
        <div>入仓码</div>
        <div>
            <el-input v-model="commitData[0].orders" placeholder="请输入 入仓码" ></el-input>
        </div>
        <div>
            <span class="number">抽检人</span>
            <span class="number">件数</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="board" placeholder="请输入抽检人"></el-input>
            </span>
            <span class="number">
                <el-input v-model="box" placeholder="请输入件数" @input="validateNumber('box')" ></el-input>
            </span>
            
        </div>
        <div>
          <el-radio-group v-model="isUrgent" >
            <el-radio :label="true">加急</el-radio>
            <el-radio :label="false">普通</el-radio>
          </el-radio-group>
        </div>
        
              <div>*一次只打一张*</div>
              <el-button type="primary" @click="borardPrint">打印</el-button>
    </div>

  </div>
</template>

<script setup>
    import { nextTick, ref,watch } from "vue";
    import { ElMessage } from "element-plus";

    const orderNumber = ref("ORD20231001");
    const printContent = ref(null);
    const printContent2 = ref(null);
    const commitData = ref([
            {
                orders:'',
                number1:'',
                date:'',
            }
    ])
    const remarks = ref("");
    const box = ref("");
    const board = ref("");
    const boxindex = ref(1);
    const radiusOrder = ref("");
    const isUrgent = ref(false);
  watch(() => commitData.value[0].orders, (newVal, oldVal) => { 
      if (newVal !== oldVal) {
              boxindex.value = 1;
              board.value = '';
              box.value = '';
              remarks.value = [];
          }
   })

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
  
  const borardPrint = async () => {
    commitData.value[0].date = getCurrentDateTime();
    try{
        await nextTick();
        if(isUrgent.value){
          window.electronAPI.sendPrintHTML(printContent2.value.innerHTML);
        }else{
          window.electronAPI.sendPrintHTML(printContent.value.innerHTML);
        }
   
        ElMessage.success("打印成功");
    }catch(e){
      console.log(e);
    }
  };
  
  const validateNumber = (type) => {
    if (type === 'box') {
      box.value = box.value.replace(/[^\d]/g, '');
    } 
  };




</script>

<style scoped>
  .print-content {
    width: 450px;
    height: 470px;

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
      margin-top: 20px;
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

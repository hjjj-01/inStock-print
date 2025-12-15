<template>
  <div>
      <div ref="printContent" class="print-content" v-show="false"> 
        <div style="font-size: 17px;width: 370px;text-align:right;margin-top: 1px;padding-right: 10px">
                板贴
              </div>
          <div style="width: 205px;">
            <div  style="font-size: 17px;width: 370px;margin-bottom: 4px;float: left;">日期:{{  commitData[0].date }}</div>
            <div style="font-size: 17px; width: 370px;float: left;margin-bottom: 4px">入仓码:{{  commitData[0].inputCode }}</div>
              <div style="font-size: 36px; width: 370px;float: left;text-align: center">{{  commitData[0].style }}</div>  
              
              <div style="display:flex;align-items: center;justify-content: starts;width: 370px;">
                <div style="font-size: 67px; width: 360px;float: left; float: left;text-align: center;height:75px;padding-top: -5px;line-height: 75px;">{{  commitData[0].name }}</div>
              </div>
          </div>
            <!-- 二维码显示区域 -->
              <div style="text-align: center; width: 220px;margin-top: 5px;padding-left: 70px;">
                <canvas ref="barcodeCanvas" style="height: 70px;margin-top: 40px;"></canvas>
              </div>
            <!-- 板数 -->
            <div style="float:left; padding-top: 8px; width:190px">
              <div  style=" float: left;font-size: 20px;">板数:共{{ board }}板</div>
            </div>
             <!-- 箱数 -->
            <div style="float:left; padding-top: 8px; width:170px">
              <div  style=" float: left;font-size: 20px;">箱数:共{{ box }}箱</div>
            </div>
                
   
              <!-- <div style="display:inline-block;width: 330px;font-size: 17px;height:48px;
              margin-top: 5px; border: 1px solid #000;margin-top: 10px; padding: 5px;" >备注：<br/>
                  <span style="font-size: 21px;"></span>
              </div> -->
              
      </div>
      <div ref="printContent2" class="print-content" v-show="false"> 
           <div style="font-size: 17px;width: 370px;text-align:right;margin-top: 1px;padding-right: 10px">
                箱贴
              </div>
          <div style="width: 205px;">
            <div  style="font-size: 17px;width: 370px;margin-bottom: 3px;float: left;">日期:{{  commitData[0].date }}</div>
            <div style="font-size: 17px; width: 370px;float: left;margin-bottom: 3px">入仓码:{{  commitData[0].inputCode }}</div>
              <div style="font-size: 36px; width: 370px;float: left;text-align: center">{{  commitData[0].style }}</div>  
              
              <div style="display:flex;align-items: center;justify-content: starts;width: 370px;">
                <div style="font-size: 67px; width: 370px;float: left;margin-bottom: 5px; float: left;height:75px;padding-top: -5px;line-height: 75px;text-align: center">{{  commitData[0].name }}</div>
              </div>
          </div>
            <!-- 二维码显示区域 -->
              <div style="text-align: center; width: 220px;margin-top: 5px;padding-left: 70px;">
                <canvas ref="barcodeCanvas2" style="height: 70px;margin-top: 40px;"></canvas>
              </div>

              <div style="float:left; padding-top: 8px; width:370px">
                <div  style=" float: left;font-size: 22px;">箱数:共{{ box }}箱,这是第{{ boxindex }}箱</div>
              </div>

      </div>


         
    <div id="box">
        <div>入仓码</div>
        <div>
            <el-input v-model="commitData[0].inputCode" placeholder="请输入 入仓码" ></el-input>
        </div>
       
        <div>款号</div>
         <div>
            <el-input v-model="commitData[0].style" placeholder="请输入 款号" ></el-input>
        </div>
        <!-- <div>CP号</div>
         <div>
            <el-input v-model="commitData[0].orders" placeholder="请输入 CP号" ></el-input>
        </div> -->
        <div>
            <span class="number">入库人员</span>
            <span class="number">CP号</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="commitData[0].name" placeholder="入库人员" @input="validateNumber('name')"></el-input>

            </span>
            <span class="number">
                <el-input v-model="commitData[0].cpCode" placeholder="请输入 CP号" @input="validateNumber('cpCode')" ></el-input>
            </span>
        </div>
        <div>
            <span class="number">板数</span>
            <span class="number">箱数</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="board" placeholder="请输入板数" @input="validateNumber('board')"></el-input>
            </span>
            <span class="number">
                <el-input v-model="box" placeholder="请输入箱数" @input="validateNumber('box')" ></el-input>
            </span>
        </div>
              <el-button type="primary" @click="borardPrint">打印板贴</el-button>
              <el-button type="primary" @click="boxPrint">打印箱贴</el-button>
    </div>

  </div>
</template>

<script setup>
import { nextTick, ref, watch } from "vue";
import { ElMessage } from "element-plus";
import JsBarcode from "jsbarcode";

const printContent = ref(null);
const printContent2 = ref(null);
const barcodeCanvas = ref(null);
const barcodeCanvas2 = ref(null);
const commitData = ref([
  {
    inputCode: "",
    cpCode: "",
    name: "",
    style: "",
    date: "",
  },
]);
const remarks = ref([]);
const box = ref("");
const board = ref("");
const boxindex = ref(1);
const boxRemark = ref("");
const boardRemark = ref("");


watch(()=>commitData.value[0].inputCode,(newVal,oldVal)=>{
  if(newVal !== oldVal){
      commitData.value[0].cpCode = '';
      commitData.value[0].style = '';
      board.value = '';
      box.value = '';
  }
})

function getCurrentDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

const generateBarcode = (canvasRef, data) => {
  if (canvasRef.value && data) {
    JsBarcode(canvasRef.value, data, {
      format: "CODE128",
      width: 2,
      height: 60,
      displayValue: true,
      fontSize: 16,
      margin: 0,
    });
  }
};

const convertCanvasToImageInHTML = async (htmlContent, canvasRef) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = htmlContent;

  const canvas = canvasRef.value;
  if (canvas) {
    const img = document.createElement("img");
    img.src = canvas.toDataURL("image/png");
    img.style.height = canvas.style.height || "100px";
    img.style.width = canvas.style.width || "100%";
    img.style.display = "block";
    // 替换canvas节点
    const canvasInTemp = tempDiv.querySelector("canvas");
    if (canvasInTemp) {
      canvasInTemp.parentNode.replaceChild(img, canvasInTemp);
    }
  }

  return tempDiv.innerHTML;
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 板贴打印
const borardPrint = async () => {
  commitData.value[0].date = getCurrentDateTime();
  boardRemark.value = remarks.value.join("/");

  try {
    for (let i = 1; i <= board.value; i++) {
      await nextTick();

      const barcodeData = `${commitData.value[0].cpCode}`;

      console.log("板贴二维码数据:", barcodeData);

      generateBarcode(barcodeCanvas, barcodeData);
      await delay(300);

      const htmlWithImage = await convertCanvasToImageInHTML(
        printContent.value.innerHTML,
        barcodeCanvas
      );

      console.log(
        "转换后的HTML包含图片:",
        htmlWithImage.includes("data:image/png;base64")
      );

      window.electronAPI.sendPrintHTML(htmlWithImage);
      await delay(200);
    }
    ElMessage.success("打印成功");
  } catch (e) {
    ElMessage.error("打印失败:" + e);
    console.error("打印错误:", e);
  }
};

// 箱贴打印
const boxPrint = async () => {
  commitData.value[0].date = getCurrentDateTime();
  boxRemark.value = remarks.value.join("/");

  try {
    for (let i = 1; i <= box.value; i++) {
      boxindex.value = i;
      await nextTick();

      const barcodeData = `${commitData.value[0].cpCode}`;
      console.log("箱贴二维码数据:", barcodeData);

      generateBarcode(barcodeCanvas2, barcodeData);
      await delay(300);

      const htmlWithImage = await convertCanvasToImageInHTML(
        printContent2.value.innerHTML,
        barcodeCanvas2
      );

      console.log(
        "转换后的HTML包含图片:",
        htmlWithImage.includes("data:image/png;base64")
      );

      window.electronAPI.sendPrintHTML(htmlWithImage);
      await delay(200);
    }

    ElMessage.success("打印成功");
  } catch (e) {
    ElMessage.error("打印失败:" + e);
    console.error("打印错误:", e);
  }
};

// 过滤非数字
const validateNumber = (type) => {
  if (type === "board") {
    board.value = board.value.replace(/[^\d]/g, "");
  } else {
    box.value = box.value.replace(/[^\d]/g, "");
  }
};
</script>


<style scoped>
  .print-content {
    width: 400px;
    /* height: 330px; */
    background: #fff;
    border: 2px solid #4e4747;
    padding-bottom: 10px;
  }
  #box{
      margin-top: -20px;
      text-align: center;
  }
  #box > div{
      margin-top: 18px;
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
  .person{
      width: 370px;
      /* height: 100px; */
      display: flex;
      align-items: center;
      justify-content: center;
  }


</style>

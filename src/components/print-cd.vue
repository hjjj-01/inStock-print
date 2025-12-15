<template>
  <div>
      <div ref="printContent" class="print-content" v-show="false"> 
          <div style="width: 205px;margin-bottom: 40px;">
            <div  style="font-size: 25px;width: 370px;margin-bottom: 5px;float: left;">日期:{{  commitData[0].date }}</div>
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">入仓码:{{  commitData[0].inputCode }}</div>
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">款号:{{  commitData[0].style }}</div>  
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">入库姓名:{{  commitData[0].name }}</div>
          </div>
              <div style="text-align: center; margin-top: 40px; width: 330px;padding-top: 20px;">
                <canvas ref="barcodeCanvas" style="height: 100px;margin-top: 40px;"></canvas>
              </div>
            <div style="float:left; padding-top: 8px; width:370px">
              <div  style=" float: left;font-size: 27px;">数量:共{{ numbers }}件，{{ unit }}</div>
            </div>
            
              <!-- <div style="display:inline-block;width: 330px;font-size: 17px;height:48px;
              margin-top: 5px; border: 1px solid #000;margin-top: 10px; padding: 5px;" >备注：<br/>
                  <span style="font-size: 21px;"></span>
              </div> -->
              <div style="font-size: 17px;width: 370px;text-align:right;margin-top: 5px;padding-right: 10px">
                次单
              </div>
      </div>
      <div ref="printContent2" class="print-content" v-show="false"> 
          <div style="width: 205px;">
            <div  style="font-size: 18px;width: 370px;margin-bottom: 5px;float: left;">日期:{{  commitData[0].date }}</div>
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">入仓码:{{  commitData[0].inputCode }}</div>
            <!-- <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">CP号:{{  commitData[0].cpCode }}</div> -->
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">款号:{{  commitData[0].style }}</div>  
            <div style="font-size: 25px; width: 370px;float: left;margin-top: 5px; float: left;">入库姓名:{{  commitData[0].name }}</div>
          </div>
              <div style="text-align: center; margin-top: 20px; width: 330px;">
                <canvas ref="barcodeCanvas2" style="height: 100px;margin-top: 40px;"></canvas>
              </div>
            
             <!-- 箱数 -->
            <div style="float:left; padding-top: 8px; width:370px">
              <div  style=" float: left;font-size: 27px;">箱数:共{{ box }}箱,这是第{{ boxindex }}箱</div>

            </div>
                
              <!-- <div style="display:inline-block;width: 330px;font-size: 17px;height:48px;
              margin-top: 5px; border: 1px solid #000;margin-top: 10px; padding: 5px;" >备注：<br/>
                  <span style="font-size: 21px;"></span>
              </div> -->
              <div style="font-size: 17px;width: 370px;text-align:right;margin-top: 5px;padding-right: 10px">
                箱贴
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
            <span class="number">打印数量</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="commitData[0].name" placeholder="入库人员" @input="validateNumber('name')"></el-input>

            </span>
            <span class="number">
                <el-input v-model="boxindex" placeholder="请输入打印数量" @input="validateNumber('boxindex')" ></el-input>
            </span>
        </div>
        <div>
            
        </div>
        <div>
            <span class="">
                <span class="">件数</span><el-input v-model="numbers" placeholder="请输入件数" @input="validateNumber('numbers')"></el-input>
            </span> 
        </div>
         <div>
            <span class="">
                <span class="">单位</span><el-input v-model="unit" placeholder="请输入单位" @input="validateNumber('unit')"></el-input>
            </span> 
        </div>
         <!-- <div>
            <span class="number">数量</span>
            <span class="number">单位</span>
        </div>
        <div>
            <span class="number">
                <el-input v-model="unitNumber" placeholder="请输入单位数量" @input="validateNumber('unitNumber')"></el-input>
            </span>
            <span class="number">
                <el-input v-model="unit" placeholder="请输入单位" @input="validateNumber('unit')" ></el-input>
            </span>
        </div> -->
              <el-button type="primary" @click="borardPrint">次单打印</el-button>
              <!-- <el-button type="primary" @click="boxPrint">打印箱贴</el-button> -->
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
const numbers = ref("");
const unit = ref("");
const unitNumber = ref("");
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

// 将canvas转换为图片并嵌入HTML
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
  // boardRemark.value = remarks.value.join("/");

  try {
    for (let i = 1; i <= boxindex.value; i++) {
      await nextTick();

      const barcodeData = `${commitData.value[0].inputCode}`;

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
// const boxPrint = async () => {
//   commitData.value[0].date = getCurrentDateTime();
//   boxRemark.value = remarks.value.join("/");

//   try {
//     for (let i = 1; i <= box.value; i++) {
//       boxindex.value = i;
//       await nextTick();

//       const barcodeData = `${commitData.value[0].cpCode}`;
//       console.log("箱贴二维码数据:", barcodeData);

//       generateBarcode(barcodeCanvas2, barcodeData);
//       await delay(300);

//       const htmlWithImage = await convertCanvasToImageInHTML(
//         printContent2.value.innerHTML,
//         barcodeCanvas2
//       );

//       console.log(
//         "转换后的HTML包含图片:",
//         htmlWithImage.includes("data:image/png;base64")
//       );

//       window.electronAPI.sendPrintHTML(htmlWithImage);
//       await delay(200);
//     }

//     ElMessage.success("打印成功");
//   } catch (e) {
//     ElMessage.error("打印失败:" + e);
//     console.error("打印错误:", e);
//   }
// };

const validateNumber = (type) => {
  if (type === "boxindex") {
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
  }
  #box{
      margin-top: -20px;
      text-align: center;
  }
  #box > div{
      margin-top: 16px;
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

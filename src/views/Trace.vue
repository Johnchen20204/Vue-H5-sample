<template>
  <div class="wrapper">
    <div class="corner-box flex flex-col items-center">
      <div class="icon-container">
        <i :class="iconClass.icon" :style="{ fontSize: '8rem', color: iconClass.color }"></i>
      </div>
      <div class="text-center result-text">{{ result }}</div>
      <div class="divider w-full"></div>
      <section class="main-content">
        <div class="label self-start">防伪码：</div>
        <div class="tip-text self-start">{{ code }}</div>
        <template v-if="isSuccess === 1 && displayName">
          <div class="label self-start">产品名称：</div>
          <div class="self-start tip-text">{{ displayName }}</div>
        </template>
        <template v-if="custName">
          <div class="label self-start">经销商：</div>
          <div class="self-start tip-text"><a href="javascript:;" @click="showDistInfo" class="dist-link">{{
            custName }}</a></div>
        </template>
        <div v-if="recordTimes >= 5" class="label self-start">
          <span>已查次数：</span>
          <span class="tip-text" style="margin:0 1rem">{{ recordTimes }}</span>
        </div>
      </section>
    </div>

    <div v-if="showDistModal" class="dist-modal" @click.self="closeDistModal">
      <div class="modal-content">
        <button class="close-button" @click="closeDistModal">×</button>
        <h3>经销商信息</h3>
        <div class="dist-info">
          <div class="dist-level">一级：<span class="level-value">{{ custName }}</span></div>
          <div class="dist-level">二级：<span class="level-value">{{ distCustName || '暂无' }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { authCode, fetchQueryLog, fetchCustInfo, fetchDistCustInfo } from '@/api/object-code';
import { ref, onMounted, computed } from 'vue';

const { params } = useRoute()
const code = ref<string>((params.code as string || '').split(',')[0]);
const result = ref<string>('请稍候');
const displayName = ref<string>('');
const isSuccess = ref<number | undefined>();
const traceCodeRef = ref<string>('');
const recordTimes = ref<number>(0);
const custName = ref<string>('');
const distCustName = ref<string>('');
const showDistModal = ref(false);
const version = computed(() => params.version as string || '1');

const iconClass = computed(() => {
  let icon = ''
  let color = '#2F8AFC';

  if (isSuccess.value === 1) {
    icon = 'iconfont icon-zhengque';
    color = '#4fb34f';
  } else if (isSuccess.value === -1) {
    icon = 'iconfont icon-jinggao';
    color = '#F56C6C';
  } else {
    icon = 'iconfont icon-dengdaizhong';
    color = '#2F8AFC';
  }

  return { icon, color };
});

const validateCode = async () => {
  try {
    const { isSuccess: success, specName, traceCode } = await authCode(version.value, code.value);

    isSuccess.value = success;
    result.value = success === 1 ? "验证成功，请放心使用！" : "防伪码不存在，谨防假冒！";
    displayName.value = specName || '';
    traceCodeRef.value = traceCode || '';
  } catch (error) {
    console.error(error);
  }
};

// 查询物流码查询记录
const getQueryLog = async () => {
  try {
    const { records } = await fetchQueryLog(traceCodeRef.value)
    recordTimes.value = (records?.length || 0) + 1
  } catch (error) {
    console.error(error);
  }
}

let _customerId: string;
let _outStockBillNO: string;

// 查询客户信息
const getCustInfo = async () => {
  try {
    const { customerId, customerName, outStockBillNO } = await fetchCustInfo(traceCodeRef.value)
    custName.value = customerName || ''
    _customerId = customerId || '';
    _outStockBillNO = outStockBillNO || '';
  } catch (error) {
    console.error(error);
  }
}

// 查询分销客户信息
const getDistCustInfo = async () => {
  try {
    const { subDmsCustomerName } = await fetchDistCustInfo({
      traceCode: traceCodeRef.value,
      oriCustomerId: _customerId,
      oriOutstockBillNo: _outStockBillNO
    })
    distCustName.value = subDmsCustomerName || '';

  } catch (error) {
    console.error(error);
  }
}

const showDistInfo = () => {
  getDistCustInfo();
  showDistModal.value = true;
};

const closeDistModal = () => {
  showDistModal.value = false;
};

onMounted(async () => {
  await validateCode();

  if (isSuccess.value === 1) {
    getQueryLog();
    getCustInfo();
  }
});

</script>

<style lang="scss" scoped>
.wrapper {
  background-color: #56bc72;
  min-height: 100vh;
  min-width: 40rem;
  height: auto;
  position: relative;
  overflow-y: auto;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 30px;
    transform: translateX(-50%);
    width: 300px;
    height: 300px;
    background: url('@/assets/images/seaways-logo.png') no-repeat;
    background-size: contain;
  }
}

.corner-box {
  z-index: 10;
  border-radius: 18px;
  background-color: white;
  position: relative;
  margin: 320px 6% 6% 6%;
  padding-top: 50px;
  min-height: calc(100% - 320px - 6%);

  .icon-container {
    text-align: center;
  }

  .result-text {
    font-size: 37px;
    font-weight: 600;
    color: #293329;
  }

  .divider {
    border-top: 1px solid #CCC;
    margin: 32px 0;
  }

  .main-content {
    width: 100%;
    padding-bottom: 150px;

    .tip-text {
      margin: 0 2rem;
      font-size: 1.8rem;
      color: #56665D;
    }

    .label {
      font-size: 1.8rem;
      padding: .75rem 0;
      margin: 0 2rem;
      color: #2B332F;
    }

    .dist-link {
      color: #2F8AFC;
      text-decoration: underline;
      cursor: pointer;
    }
  }

  .qrcode {
    position: absolute;
    bottom: 30px;

    img {
      width: 180px;
      height: 180px;
      margin: 0 auto;
    }

    .qrcode-tip {
      padding-top: 10px;
      margin: 0 auto;
      font-size: 24px;
      text-align: center;
      color: #838383;
    }
  }

  .distributor-link {
    color: #2F8AFC;
    text-decoration: underline;
    cursor: pointer;

    &:hover {
      background-color: rgba(47, 138, 252, 0.1);
      text-decoration: none;
    }

    &:active {
      background-color: rgba(47, 138, 252, 0.2);
    }
  }
}

.dist-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;

  .modal-content {
    background-color: white;
    border-radius: 12px;
    padding: 30px;
    width: 80%;
    text-align: center;
    position: relative;

    h3 {
      font-size: 32px;
      margin-bottom: 20px;
    }
  }

  .dist-info {
    margin-top: 10px;
    text-align: left;

    .dist-level {
      font-size: 28px;
      margin-bottom: 15px;

      .level-value {
        color: #56665D;
      }
    }
  }

  .close-button {
    position: absolute;
    top: 10px;
    right: 15px;
    background: none;
    border: none;
    font-size: 40px;
    cursor: pointer;
    color: #999;
    line-height: 1;
    padding: 5px;
  }
}
</style>

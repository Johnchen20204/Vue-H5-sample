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
          <div class="self-start tip-text">{{ custName }}</div>
        </template>
        <div v-if="recordTimes >= 5" class="label self-start">
          <span>已查次数：</span>
          <span class="tip-text" style="margin:0 1rem">{{ recordTimes }}</span>
        </div>
      </section>
      <!-- <section class="qrcode text-center">
        <div>
          <img src="@/assets/images/qrcode-15cm.jpg" />
        </div>
        <div class="qrcode-tip">
          长按识别<br />关注微信公众号
        </div>
      </section> -->
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { authCode, fetchQueryLog, fetchCustInfo } from '@/api/object-code';
import { ref, onMounted, computed } from 'vue';

const route = useRoute()
const code = ref<string>(route.params?.code as string);
const result = ref('请稍候');
const displayName = ref('');
const isSuccess = ref<number | undefined>();
const traceCodeRef = ref('');
const recordTimes = ref(0);
const custName = ref('');

const version = computed(() => route.params.version as string || '1');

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
    const result = await fetchQueryLog({
      traceCode: traceCodeRef.value,
      geoInfo: {}
    })

    recordTimes.value = (result?.records?.length || 0) + 1
  } catch (error) {
    console.error(error);
  }
}

// 查询客户信息
const getCustInfo = async () => {
  try {
    const result = await fetchCustInfo({
      traceCode: traceCodeRef.value,
    })

    custName.value = result?.customerName

  } catch (error) {
    console.error(error);
  }
}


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
  // max-height: 300%;
  // min-height: 86rem;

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
  // border: 1px solid rgba(23, 85, 127, 0.65);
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
}
</style>

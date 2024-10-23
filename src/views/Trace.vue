<template>
  <div class="wrapper relative">
    <div class="corner-box flex flex-col items-center">
      <div class="icon-container">
        <i :class="iconClass.icon" :style="{ fontSize: '5rem', color: iconClass.color }"></i>
      </div>
      <div class="text-center result-text">{{ result }}</div>
      <div class="divider w-full"></div>
      <div class="label self-start">防伪码：</div>
      <div class="code self-start">{{ code }}</div>
      <template v-if="isSuccess === 1 && displayName">
        <div class="label self-start">产品名称：</div>
        <div class="self-start tip-text">{{ displayName }}</div>
      </template>
      <template v-if="custName">
        <div class="label self-start">经销商：</div>
        <div class="self-start tip-text">{{ custName }}</div>
      </template>
      <div v-if="recordTimes >= 3" class="label self-start">
        <span>已查次数：</span>
        <span class="tip-text" style="margin:0 1rem">{{ recordTimes }}</span>
      </div>
      <section class="qrcode text-center">
        <div class="qrcode-img">
          <img src="@/assets/images/qrcode-15cm.jpg" />
        </div>
        <div class="qrcode-tip">
          长按识别<br />关注微信公众号
        </div>
      </section>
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
    color = '#2F8AFC';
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
.tip-text {
  margin: 0 2rem;
  font-size: 1.8rem;
  color: #838383;

}

.icon-container {
  text-align: center;
}

.result-text {
  font-size: 32px;
  color: #4e83b3;
}

.divider {
  border-top: 1px solid #CCC;
  margin: 32px 0;
}

.label {
  font-size: 1.8rem;
  padding: .75rem 0;
  margin: 0 2rem;
  color: #838383;
}

.code {
  font-size: 1.8rem;
  margin: 0 2rem;
  color: #838383;
}

.wrapper {
  background-color: #0074bf;
  height: 100%;
  min-width: 40rem;
  min-height: 86rem;
}

.wrapper::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 10px;
  transform: translateX(-50%);
  width: 280px;
  height: 200px;
  background: url('@/assets/images/seaways-logo.jpg') no-repeat;
  background-size: contain;
}

.corner-box {
  border: 1px solid rgba(23, 85, 127, 0.65);
  border-radius: 12px;
  background-color: white;
  position: relative;
  margin: 200px 6% 6% 6%;
  padding-top: 50px;
  height: calc(100% - 200px - 6%)
}

.qrcode {
  position: absolute;
  bottom: 80px;
}

.qrcode img {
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
</style>

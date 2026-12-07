<template>
  <!-- 设置组件：仅保留当前版本与 GitHub 开源地址 -->
  <div class="setting-box" :class="{ 'is-dark': isDark }">
    <div class="info-card">
      <div class="info-item">
        <span class="info-label">当前版本</span>
        <span class="info-value version-badge">v1.1.7</span>
      </div>
      <div class="info-item repo-item">
        <span class="info-label">GitHub 开源地址</span>
        <a
          class="info-link"
          href="https://github.com/simple66666/yichenribao"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/simple66666/yichenribao
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState(['isDark'])
  }
}
</script>

<style lang="less" scoped>
.setting-box {
  padding: 16px 14px;
  min-height: calc(100vh - 50px);
  box-sizing: border-box;
  background-color: #f6f6f6;
}

.info-card {
  background-color: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.info-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f2f2f2;
  gap: 12px;

  &:last-child {
    border-bottom: none;
  }
}

.repo-item {
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.info-label {
  font-size: 15px;
  font-weight: 500;
  color: #1f2329;
}

.info-value {
  font-size: 14px;
  color: #666666;
}

.version-badge {
  padding: 2px 10px;
  border-radius: 999px;
  background-color: rgba(0, 132, 255, 0.1);
  color: #0084ff;
  font-weight: 600;
  font-size: 13px;
}

.info-link {
  font-size: 13px;
  color: #0084ff;
  word-break: break-all;
  line-height: 1.5;

  &:hover {
    text-decoration: underline;
  }
}

.setting-box.is-dark {
  background-color: #121212;

  .info-card {
    background-color: #1c1c1e;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  }

  .info-item {
    border-bottom-color: #2c2c2e;
  }

  .info-label {
    color: #f2f2f2;
  }

  .version-badge {
    background-color: rgba(77, 166, 255, 0.16);
    color: #4da6ff;
  }

  .info-link {
    color: #4da6ff;
  }
}
</style>

<script setup lang="ts">
import { enchantmentRows } from './enchantments-data'
</script>

<template>
  <div class="enchantments-table-wrap">
    <el-table
      :data="enchantmentRows"
      border
      stripe
      size="small"
      class="enchantments-el-table"
      empty-text="暂无数据"
    >
      <el-table-column label="图标" width="64" align="center" fixed>
        <template #default="{ row }">
          <span class="enchant-icon" :title="row.id">{{ row.icon }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="id" label="ID" min-width="120" show-overflow-tooltip />
      <el-table-column prop="nameZh" label="中文名" min-width="96" show-overflow-tooltip />
      <el-table-column prop="source" label="来源" min-width="160" show-overflow-tooltip />
      <el-table-column prop="sourceType" label="来源类型" min-width="108" show-overflow-tooltip />
      <el-table-column prop="targetCard" label="目标卡" min-width="140" show-overflow-tooltip />
      <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
      <el-table-column prop="notes" label="备注" min-width="160" show-overflow-tooltip />
    </el-table>
  </div>
</template>

<style scoped>
.enchantments-table-wrap {
  width: 100%;
  overflow-x: auto;
  margin: 1rem 0;
}

.enchant-icon {
  display: inline-flex;
  width: 2rem;
  height: 2rem;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 1rem;
  line-height: 1;
  background: var(--el-fill-color-light);
  color: var(--el-color-primary);
  border: 1px solid var(--el-border-color-lighter);
}

:deep(.enchantments-el-table) {
  --el-table-header-bg-color: var(--vp-c-bg-soft);
  --el-table-tr-bg-color: var(--vp-c-bg);
  --el-table-expanded-cell-bg-color: var(--vp-c-bg);
  --el-table-row-hover-bg-color: var(--vp-c-bg-soft);
  --el-table-border-color: var(--vp-c-divider);
  --el-table-text-color: var(--vp-c-text-1);
  --el-table-header-text-color: var(--vp-c-text-2);
}
</style>

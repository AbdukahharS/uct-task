<script setup lang='ts'>
import { reactive } from 'vue'
import { ElInput, ElSelect, ElOption } from 'element-plus'
import { POSITIONS, POSITION_LABELS } from '../constants/positions'

export interface FilterState {
  search: string
  position: string
  isActive: string
}

const filters = reactive<FilterState>({
  search: '',
  position: '',
  isActive: ''
})

const emit = defineEmits<{
  'update:filters': [filters: FilterState]
}>()

const updateFilters = () => {
  emit('update:filters', { ...filters })
}
</script>

<template>
  <div class='filter-bar'>
    <el-input
      v-model='filters.search'
      placeholder='Search by name...'
      clearable
      @input='updateFilters'
      style='width: 200px; margin-right: 12px'
    />
    <el-select
      v-model='filters.position'
      placeholder='Position'
      clearable
      @change='updateFilters'
      style='width: 150px; margin-right: 12px'
    >
      <el-option label='All' value='' />
      <el-option
        v-for='pos in POSITIONS'
        :key='pos'
        :label='POSITION_LABELS[pos]'
        :value='pos'
      />
    </el-select>
    <el-select
      v-model='filters.isActive'
      placeholder='Status'
      clearable
      @change='updateFilters'
      style='width: 130px'
    >
      <el-option label='All' value='' />
      <el-option label='Active' value='active' />
      <el-option label='Inactive' value='inactive' />
    </el-select>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  margin-bottom: 16px;
}
</style>
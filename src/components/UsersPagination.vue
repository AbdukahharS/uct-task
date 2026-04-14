<script setup lang='ts'>
import { ElPagination } from 'element-plus'

defineProps<{
  total: number
  pageSize: number
  currentPage: number
}>()

const emit = defineEmits<{
  'update:currentPage': [page: number]
  'update:pageSize': [size: number]
}>()

const handlePageChange = (page: number) => {
  emit('update:currentPage', page)
}

const handleSizeChange = (size: number) => {
  emit('update:pageSize', size)
}
</script>

<template>
  <div class='pagination-wrapper'>
    <el-pagination
      :current-page='currentPage'
      :page-size='pageSize'
      :page-sizes='[10, 20, 50]'
      :total='total'
      layout='total, sizes, prev, pager, next, jumper'
      @size-change='handleSizeChange'
      @current-change='handlePageChange'
    />
  </div>
</template>

<style scoped>
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
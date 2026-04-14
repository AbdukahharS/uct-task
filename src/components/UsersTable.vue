<script setup lang='ts'>
import type { User } from '../types/user'
import { ElButton, ElTag } from 'element-plus'

defineProps<{
  users: User[]
}>()

const emit = defineEmits<{
  edit: [user: User]
  delete: [id: number]
}>()

const positionType = (position: string): 'info' | 'primary' | 'success' | 'warning' | 'danger' => {
  const map: Record<string, 'info' | 'primary' | 'success' | 'warning' | 'danger'> = {
    'front-end': 'primary',
    'back-end': 'success',
    'full-stack': 'warning'
  }
  return map[position] || 'info'
}

const statusType = (isActive: boolean) => isActive ? 'success' : 'danger'
const statusText = (isActive: boolean) => isActive ? 'Active' : 'Inactive'
</script>

<template>
  <el-table :data='users' style='width: 100%'>
    <el-table-column prop='id' label='#' width='60' />
    <el-table-column prop='name' label='Name' min-width='150' />
    <el-table-column prop='age' label='Age' width='80' />
    <el-table-column label='Position' width='120'>
      <template #default='{ row }'>
        <el-tag :type='positionType(row.info.position)'>
          {{ row.info.position }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label='Status' width='100'>
      <template #default='{ row }'>
        <el-tag :type='statusType(row.info.isActive)'>
          {{ statusText(row.info.isActive) }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column label='Actions' width='160'>
      <template #default='{ row }'>
        <el-button size='small' @click='emit(&quot;edit&quot;, row)'>Edit</el-button>
        <el-button size='small' type='danger' @click='emit(&quot;delete&quot;, row.id)'>Delete</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>
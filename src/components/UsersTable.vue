<script setup lang='ts'>
import type { User } from '../types/user'
import { ElButton, ElTag } from 'element-plus'
import { POSITION_TAG_TYPES } from '../constants/positions'

defineProps<{
  users: User[]
}>()

const emit = defineEmits<{
  edit: [user: User]
  delete: [id: string]
}>()

const getTagType = (position: string) => POSITION_TAG_TYPES[position as keyof typeof POSITION_TAG_TYPES] || 'info'

const statusType = (isActive: boolean) => isActive ? 'success' : 'danger'
const statusText = (isActive: boolean) => isActive ? 'Active' : 'Inactive'
</script>

<template>
  <el-table :data='users' style='width: 100%'>
    <el-table-column type='index' label='#' width='60' />
    <el-table-column prop='name' label='Name' min-width='150' />
    <el-table-column prop='age' label='Age' width='80' />
    <el-table-column label='Position' width='120'>
      <template #default='{ row }'>
        <el-tag :type='getTagType(row.info.position)'>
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
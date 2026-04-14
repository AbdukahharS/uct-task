<script setup lang='ts'>
import { ref, computed, watch } from 'vue'
import { ElButton, ElMessageBox } from 'element-plus'
import type { User } from './types/user'
import { users as mockUsers } from './mock/users'
import UsersTable from './components/UsersTable.vue'
import UsersFilter, { type FilterState } from './components/UsersFilter.vue'
import UsersPagination from './components/UsersPagination.vue'
import UserFormModal from './components/UserFormModal.vue'

const users = ref<User[]>([...mockUsers])

const filters = ref<FilterState>({
  search: '',
  position: '',
  isActive: ''
})

const currentPage = ref(1)
const pageSize = ref(10)

const modalVisible = ref(false)
const editingUser = ref<User | undefined>(undefined)

const filteredUsers = computed(() => {
  let result = users.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(u => u.name.toLowerCase().includes(search))
  }

  if (filters.value.position) {
    result = result.filter(u => u.info.position === filters.value.position)
  }

  if (filters.value.isActive) {
    const isActive = filters.value.isActive === 'active'
    result = result.filter(u => u.info.isActive === isActive)
  }

  return result
})

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredUsers.value.slice(start, start + pageSize.value)
})

const total = computed(() => filteredUsers.value.length)

watch(filters, () => {
  currentPage.value = 1
}, { deep: true })

const handleFiltersUpdate = (newFilters: FilterState) => {
  filters.value = newFilters
}

const handleCreate = () => {
  editingUser.value = undefined
  modalVisible.value = true
}

const handleEdit = (user: User) => {
  editingUser.value = user
  modalVisible.value = true
}

const handleDelete = async (id: number) => {
  try {
    await ElMessageBox.confirm('Are you sure you want to delete this user?', 'Confirm Delete', {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning'
    })
    const index = users.value.findIndex(u => u.id === id)
    if (index !== -1) {
      users.value.splice(index, 1)
    }
  } catch {
    // User cancelled
  }
}

const handleSave = (user: User) => {
  if (editingUser.value) {
    const index = users.value.findIndex(u => u.id === editingUser.value!.id)
    if (index !== -1) {
      users.value[index] = { ...user, id: editingUser.value.id }
    }
  } else {
    const newId = Math.max(...users.value.map(u => u.id), 0) + 1
    users.value.push({ ...user, id: newId })
  }
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}

const handlePageSizeChange = (size: number) => {
  pageSize.value = size
  currentPage.value = 1
}
</script>

<template>
  <div class='users-page'>
    <div class='header'>
      <h1>Users Management</h1>
      <el-button type='primary' @click='handleCreate'>Create User</el-button>
    </div>
    
    <UsersFilter @update:filters='handleFiltersUpdate' />
    
    <UsersTable
      :users='paginatedUsers'
      @edit='handleEdit'
      @delete='handleDelete'
    />
    
    <UsersPagination
      :total='total'
      :page-size='pageSize'
      :current-page='currentPage'
      @update:current-page='handlePageChange'
      @update:page-size='handlePageSizeChange'
    />

    <UserFormModal
      :visible='modalVisible'
      :user='editingUser'
      @update:visible='modalVisible = $event'
      @save='handleSave'
      @close='modalVisible = false'
    />
  </div>
</template>

<style scoped>
.users-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
}
</style>
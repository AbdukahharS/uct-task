<script setup lang='ts'>
import { ref, watch, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElDialog, ElForm, ElFormItem, ElInput, ElSelect, ElOption, ElSwitch } from 'element-plus'
import type { User } from '../types/user'

const props = defineProps<{
  visible: boolean
  user?: User
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  save: [user: User]
  close: []
}>()

const formRef = ref<FormInstance>()
const isEdit = computed(() => !!props.user)
const dialogTitle = computed(() => isEdit.value ? 'Edit User' : 'Create User')

const form = ref({
  name: '',
  age: 18,
  position: 'front-end' as 'front-end' | 'back-end' | 'full-stack',
  isActive: true
})

const rules: FormRules = {
  name: [
    { required: true, message: 'Name is required', trigger: 'blur' },
    { min: 2, message: 'Name must be at least 2 characters', trigger: 'blur' }
  ],
  age: [
    { required: true, message: 'Age is required', trigger: 'blur' },
    { type: 'number', min: 1, max: 100, message: 'Age must be between 1 and 100', trigger: 'blur' }
  ]
}

watch(() => props.visible, (val) => {
  if (val) {
    if (props.user) {
      form.value = {
        name: props.user.name,
        age: props.user.age,
        position: props.user.info.position,
        isActive: props.user.info.isActive
      }
    } else {
      form.value = {
        name: '',
        age: 18,
        position: 'front-end',
        isActive: true
      }
    }
  }
})

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate()
  
  const userData: User = {
    id: props.user?.id ?? Date.now(),
    name: form.value.name,
    age: form.value.age,
    info: {
      position: form.value.position,
      isActive: form.value.isActive
    }
  }
  emit('save', userData)
  emit('update:visible', false)
}

const handleClose = () => {
  emit('close')
  emit('update:visible', false)
}
</script>

<template>
  <el-dialog
    :model-value='visible'
    :title='dialogTitle'
    width='500px'
    @close='handleClose'
  >
    <el-form ref='formRef' :model='form' :rules='rules' label-width='80px'>
      <el-form-item label='Name' prop='name'>
        <el-input v-model='form.name' />
      </el-form-item>
      <el-form-item label='Age' prop='age'>
        <el-input v-model.number='form.age' type='number' />
      </el-form-item>
      <el-form-item label='Position'>
        <el-select v-model='form.position'>
          <el-option label='Front-end' value='front-end' />
          <el-option label='Back-end' value='back-end' />
          <el-option label='Full-stack' value='full-stack' />
        </el-select>
      </el-form-item>
      <el-form-item label='Active'>
        <el-switch v-model='form.isActive' />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click='handleClose'>Cancel</el-button>
      <el-button type='primary' @click='handleSubmit'>Save</el-button>
    </template>
  </el-dialog>
</template>
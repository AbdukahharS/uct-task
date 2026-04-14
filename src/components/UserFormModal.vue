<script setup lang='ts'>
import { ref, watch, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElDialog, ElForm, ElFormItem, ElInput, ElSelect, ElOption, ElSwitch } from 'element-plus'
import type { User } from '../types/user'
import { POSITIONS, POSITION_LABELS, type Position } from '../constants/positions'
import { v4 as uuidv4 } from 'uuid'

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
  position: POSITIONS[0] as Position,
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
        position: props.user.info.position as Position,
        isActive: props.user.info.isActive
      }
    } else {
      form.value = {
        name: '',
        age: 18,
        position: POSITIONS[0] as Position,
        isActive: true
      }
    }
  }
})

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate()
  
  const userData: User = {
    id: props.user?.id ?? uuidv4(),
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
          <el-option
            v-for='pos in POSITIONS'
            :key='pos'
            :label='POSITION_LABELS[pos]'
            :value='pos'
          />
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
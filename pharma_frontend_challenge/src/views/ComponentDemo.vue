<template>
  <div class="component-demo">
    <el-card class="demo-section">
      <template #header>
        <h2>基础组件演示 - Base Components Demo</h2>
      </template>

      <!-- BaseTable Demo -->
      <div class="demo-block">
        <h3>1. BaseTable 组件</h3>
        <BaseTable
          :data="tableData"
          :loading="tableLoading"
          :show-pagination="true"
          :current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          @page-change="handlePageChange"
          @size-change="handleSizeChange"
          @row-click="handleRowClick"
        >
          <el-table-column type="selection" width="55" />
          <el-table-column prop="id" label="ID" width="100" />
          <el-table-column prop="name" label="名称" min-width="150" />
          <el-table-column prop="status" label="状态" width="120">
            <template #default="{ row }">
              <el-tag :type="row.status === 'active' ? 'success' : 'info'">
                {{ row.status === 'active' ? '激活' : '未激活' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="date" label="日期" width="180" />
          <el-table-column label="操作" width="150" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button link type="danger" size="small" @click="handleDelete(row)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </BaseTable>
      </div>

      <!-- BaseForm Demo -->
      <div class="demo-block">
        <h3>2. BaseForm 组件</h3>
        <BaseForm
          v-model="formData"
          :rules="formRules"
          :submit-loading="formLoading"
          @submit="handleFormSubmit"
          @reset="handleFormReset"
        >
          <el-form-item label="名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入名称" />
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="formData.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-select v-model="formData.status" placeholder="请选择状态">
              <el-option label="激活" value="active" />
              <el-option label="未激活" value="inactive" />
            </el-select>
          </el-form-item>
          <el-form-item label="日期" prop="date">
            <el-date-picker
              v-model="formData.date"
              type="date"
              placeholder="选择日期"
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="描述" prop="description">
            <el-input
              v-model="formData.description"
              type="textarea"
              :rows="3"
              placeholder="请输入描述"
            />
          </el-form-item>
        </BaseForm>
      </div>

      <!-- BaseDialog Demo -->
      <div class="demo-block">
        <h3>3. BaseDialog 组件</h3>
        <el-button type="primary" @click="dialogVisible = true">
          打开对话框
        </el-button>

        <BaseDialog
          v-model="dialogVisible"
          title="示例对话框"
          width="600px"
          :confirm-loading="dialogLoading"
          @confirm="handleDialogConfirm"
          @cancel="handleDialogCancel"
        >
          <p>这是一个基础对话框组件的演示。</p>
          <p>支持自定义标题、宽度、确认/取消按钮文本等。</p>
          <el-form :model="dialogFormData" label-width="80px">
            <el-form-item label="用户名">
              <el-input v-model="dialogFormData.username" />
            </el-form-item>
            <el-form-item label="密码">
              <el-input v-model="dialogFormData.password" type="password" />
            </el-form-item>
          </el-form>
        </BaseDialog>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { BaseTable, BaseForm, BaseDialog } from '@/components/common'

// BaseTable Demo Data
const tableLoading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

const tableData = ref([
  {
    id: '1',
    name: '示例数据 1',
    status: 'active',
    date: '2024-01-01',
  },
  {
    id: '2',
    name: '示例数据 2',
    status: 'inactive',
    date: '2024-01-02',
  },
  {
    id: '3',
    name: '示例数据 3',
    status: 'active',
    date: '2024-01-03',
  },
  {
    id: '4',
    name: '示例数据 4',
    status: 'active',
    date: '2024-01-04',
  },
  {
    id: '5',
    name: '示例数据 5',
    status: 'inactive',
    date: '2024-01-05',
  },
])

const handlePageChange = (page: number) => {
  currentPage.value = page
  ElMessage.info(`切换到第 ${page} 页`)
}

const handleSizeChange = (size: number) => {
  pageSize.value = size
  ElMessage.info(`每页显示 ${size} 条`)
}

const handleRowClick = (row: any) => {
  ElMessage.success(`点击了行: ${row.name}`)
}

const handleEdit = (row: any) => {
  ElMessage.info(`编辑: ${row.name}`)
}

const handleDelete = (row: any) => {
  ElMessage.warning(`删除: ${row.name}`)
}

// BaseForm Demo Data
const formLoading = ref(false)
const formData = reactive({
  name: '',
  email: '',
  status: '',
  date: '',
  description: '',
})

const formRules = {
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  date: [{ required: true, message: '请选择日期', trigger: 'change' }],
}

const handleFormSubmit = (data: any) => {
  formLoading.value = true
  setTimeout(() => {
    formLoading.value = false
    ElMessage.success('表单提交成功！')
    console.log('提交的数据:', data)
  }, 1000)
}

const handleFormReset = () => {
  ElMessage.info('表单已重置')
}

// BaseDialog Demo Data
const dialogVisible = ref(false)
const dialogLoading = ref(false)
const dialogFormData = reactive({
  username: '',
  password: '',
})

const handleDialogConfirm = () => {
  dialogLoading.value = true
  setTimeout(() => {
    dialogLoading.value = false
    dialogVisible.value = false
    ElMessage.success('对话框确认成功！')
    console.log('对话框数据:', dialogFormData)
  }, 1000)
}

const handleDialogCancel = () => {
  ElMessage.info('对话框已取消')
}
</script>

<style scoped lang="scss">
.component-demo {
  padding: 20px;

  .demo-section {
    margin-bottom: 20px;
  }

  .demo-block {
    margin-bottom: 40px;

    &:last-child {
      margin-bottom: 0;
    }

    h3 {
      margin-bottom: 16px;
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }
  }
}
</style>

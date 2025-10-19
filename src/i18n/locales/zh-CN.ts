export default {
  common: {
    confirm: '确认',
    cancel: '取消',
    close: '关闭',
    submit: '提交',
    reset: '重置',
    search: '搜索',
    add: '添加',
    edit: '编辑',
    delete: '删除',
    save: '保存',
    view: '查看',
    detail: '详情',
    viewDetail: '查看详情',
    actions: '操作',
    loading: '加载中...',
    noData: '暂无数据',
    success: '成功',
    failed: '失败',
    error: '错误',
    warning: '警告',
    info: '信息',
    none: '无',
    total: '总记录',
    pending: '待处理',
    fulfilled: '已完成',
    execute: '执行',
    startDate: '开始日期',
    endDate: '结束日期',
  },

  errors: {
    requestFailed: '请求失败',
    badRequest: '请求参数错误',
    unauthorized: '未授权，请登录',
    forbidden: '拒绝访问',
    notFound: '请求的资源不存在',
    serverError: '服务器错误',
    badGateway: '网关错误',
    serviceUnavailable: '服务不可用',
    gatewayTimeout: '网关超时',
    networkError: '网络请求失败，请检查网络连接',
    operationFailed: '操作失败',
  },

  nav: {
    drugManagement: '药品管理',
    pharmacyManagement: '药房管理',
    prescriptionManagement: '处方管理',
    auditLogs: '审计日志',
  },

  drug: {
    title: '药品管理',
    addDrug: '添加药品',
    editDrug: '编辑药品',
    drugId: '药品ID',
    drugName: '药品名称',
    manufacturer: '制造商',
    batch: '批次号',
    expiry: '过期日期',
    expiryDate: '过期日期',
    stock: '库存',
    limit: '每药房限额',
    status: '状态',
    expired: '已过期',
    normal: '正常',

    // Form labels
    form: {
      name: '药品名称',
      manufacturer: '制造商',
      batch: '批次号',
      expiry: '过期日期',
      stock: '库存数量',
      limit: '每药房限额',
    },

    // Validation messages
    validation: {
      nameRequired: '请输入药品名称',
      nameLength: '长度在 2 到 50 个字符',
      manufacturerRequired: '请输入制造商',
      manufacturerLength: '长度在 2 到 50 个字符',
      batchRequired: '请输入批次号',
      batchLength: '长度在 2 到 50 个字符',
      expiryRequired: '请选择过期日期',
      expiryInvalid: '过期日期必须晚于今天',
      stockRequired: '请输入库存数量',
      stockMin: '库存数量不能为负数',
      limitRequired: '请输入每药房限额',
      limitMin: '限额必须大于0',
    },

    // Messages
    messages: {
      addSuccess: '添加药品成功',
      addFailed: '添加药品失败',
      updateSuccess: '药品更新成功',
      updateFailed: '更新药品失败',
      deleteSuccess: '药品删除成功',
      deleteFailed: '删除药品失败',
      deleteConfirm: '确定要删除这个药品吗？',
      loadFailed: '加载药品列表失败',
      checkForm: '请检查表单填写是否正确',
    },
  },

  pharmacy: {
    title: '药房管理',
    pharmacyId: '药房ID',
    pharmacyName: '药房名称',
    detail: '药房详情',
    allocatedDrugs: '分配药品清单',
    allocationLimit: '分配限额',
    noAllocatedDrugs: '暂无分配药品',
    totalPharmacies: '共 {count} 家药房',

    // Messages
    messages: {
      loadFailed: '加载药房列表失败',
      loadDetailFailed: '加载药房详情失败',
    },
  },

  prescription: {
    title: '处方管理',
    prescriptionId: '处方ID',
    patientId: '患者ID',
    patientName: '患者姓名',
    pharmacyId: '药房ID',
    pharmacyName: '药房名称',
    status: '状态',
    createdAt: '创建时间',
    actions: '操作',
    detail: '处方详情',
    drugList: '药品清单',
    dosage: '剂量',
    unit: '单位',
    validationStatus: '验证状态',
    errorMessage: '错误信息',
    exceedsAllocation: '超出限额',
    fulfillPrescription: '执行处方',
    fulfillConfirmMessage: '请确认所有药品信息无误后执行处方',

    // Status
    statusPending: '待处理',
    statusFulfilled: '已完成',
    statusFailed: '失败',

    // Stats
    stats: {
      pending: '待处理',
      fulfilled: '已完成',
      failed: '失败',
    },

    // Messages
    messages: {
      loadFailed: '加载处方列表失败',
      loadDetailFailed: '加载处方详情失败',
      fulfillConfirm: '确认要执行此处方吗？',
      fulfillSuccess: '处方执行成功',
      fulfillFailed: '处方执行失败',
      cannotFulfill: '存在问题，无法执行处方',
    },
  },

  audit: {
    title: '审计日志',
    logId: '日志ID',
    logDetail: '审计日志详情',
    prescriptionId: '处方ID',
    patientId: '患者ID',
    pharmacyId: '药房ID',
    status: '状态',
    createdAt: '创建时间',
    actions: '操作',
    drugsRequested: '请求的药品',
    drugsDispensed: '已配发的药品',
    noDrugsDispensed: '无配发药品',
    failureReasons: '失败原因',

    // Status
    statusSuccess: '成功',
    statusFailed: '失败',

    // Stats
    stats: {
      total: '总记录',
      success: '成功',
      failed: '失败',
    },

    // Filter
    filter: {
      title: '筛选条件',
      prescriptionId: '处方ID',
      patientId: '患者ID',
      pharmacyId: '药房ID',
      status: '状态',
      statusAll: '全部',
      statusSuccess: '成功',
      statusFailed: '失败',
      search: '搜索',
      reset: '重置',
    },

    // Detail
    detail: {
      title: '日志详情',
      basicInfo: '基本信息',
      errorInfo: '错误信息',
      noError: '无错误',
    },

    // Messages
    messages: {
      loadFailed: '加载审计日志失败',
    },
  },
}

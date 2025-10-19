export default {
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    close: 'Close',
    submit: 'Submit',
    reset: 'Reset',
    search: 'Search',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    view: 'View',
    detail: 'Detail',
    viewDetail: 'View Detail',
    actions: 'Actions',
    loading: 'Loading...',
    noData: 'No Data',
    success: 'Success',
    failed: 'Failed',
    error: 'Error',
    warning: 'Warning',
    info: 'Info',
    total: 'Total',
    pending: 'Pending',
    fulfilled: 'Fulfilled',
    execute: 'Execute',
    startDate: 'Start Date',
    endDate: 'End Date',
  },
  
  nav: {
    drugManagement: 'Drug Management',
    pharmacyManagement: 'Pharmacy Management',
    prescriptionManagement: 'Prescription Management',
    auditLogs: 'Audit Logs',
  },
  
  drug: {
    title: 'Drug Management',
    addDrug: 'Add Drug',
    editDrug: 'Edit Drug',
    drugId: 'Drug ID',
    drugName: 'Drug Name',
    manufacturer: 'Manufacturer',
    batch: 'Batch',
    expiry: 'Expiry',
    expiryDate: 'Expiry Date',
    stock: 'Stock',
    limit: 'Limit Per Pharmacy',
    status: 'Status',
    expired: 'Expired',
    normal: 'Normal',
    
    // Form labels
    form: {
      name: 'Drug Name',
      manufacturer: 'Manufacturer',
      batch: 'Batch Number',
      expiry: 'Expiry Date',
      stock: 'Stock Quantity',
      limit: 'Limit Per Pharmacy',
    },
    
    // Validation messages
    validation: {
      nameRequired: 'Please enter drug name',
      nameLength: 'Length should be 2 to 50 characters',
      manufacturerRequired: 'Please enter manufacturer',
      manufacturerLength: 'Length should be 2 to 50 characters',
      batchRequired: 'Please enter batch number',
      batchLength: 'Length should be 2 to 50 characters',
      expiryRequired: 'Please select expiry date',
      expiryInvalid: 'Expiry date must be after today',
      stockRequired: 'Please enter stock quantity',
      stockMin: 'Stock quantity cannot be negative',
      limitRequired: 'Please enter limit per pharmacy',
      limitMin: 'Limit must be greater than 0',
    },
    
    // Messages
    messages: {
      addSuccess: 'Drug added successfully',
      addFailed: 'Failed to add drug',
      loadFailed: 'Failed to load drug list',
      checkForm: 'Please check if the form is filled correctly',
    },
  },
  
  pharmacy: {
    title: 'Pharmacy Management',
    pharmacyId: 'Pharmacy ID',
    pharmacyName: 'Pharmacy Name',
    totalPharmacies: 'Total {count} pharmacies',
    
    // Messages
    messages: {
      loadFailed: 'Failed to load pharmacy list',
      loadDetailFailed: 'Failed to load pharmacy details',
    },
  },
  
  prescription: {
    title: 'Prescription Management',
    prescriptionId: 'Prescription ID',
    patientId: 'Patient ID',
    patientName: 'Patient Name',
    pharmacyId: 'Pharmacy ID',
    status: 'Status',
    createdAt: 'Created At',
    actions: 'Actions',
    
    // Status
    statusPending: 'Pending',
    statusFulfilled: 'Fulfilled',
    statusFailed: 'Failed',
    
    // Stats
    stats: {
      pending: 'Pending',
      fulfilled: 'Fulfilled',
      failed: 'Failed',
    },
    
    // Detail
    detail: {
      title: 'Prescription Detail',
      basicInfo: 'Basic Information',
      drugList: 'Drug List',
      drugName: 'Drug Name',
      quantity: 'Quantity',
      issueStatus: 'Issue Status',
      noIssue: 'No Issue',
      hasIssue: 'Has Issue',
      isExpired: 'Drug expired',
      exceedsAllocation: 'Exceeds pharmacy allocation',
    },
    
    // Messages
    messages: {
      loadFailed: 'Failed to load prescription list',
      loadDetailFailed: 'Failed to load prescription details',
      fulfillConfirm: 'Are you sure you want to fulfill this prescription?',
      fulfillSuccess: 'Prescription fulfilled successfully',
      fulfillFailed: 'Failed to fulfill prescription',
      cannotFulfill: 'Cannot fulfill prescription due to issues',
    },
  },
  
  audit: {
    title: 'Audit Logs',
    logId: 'Log ID',
    prescriptionId: 'Prescription ID',
    patientId: 'Patient ID',
    pharmacyId: 'Pharmacy ID',
    status: 'Status',
    createdAt: 'Created At',
    actions: 'Actions',
    
    // Status
    statusSuccess: 'Success',
    statusFailed: 'Failed',
    
    // Stats
    stats: {
      total: 'Total',
      success: 'Success',
      failed: 'Failed',
    },
    
    // Filter
    filter: {
      title: 'Filter',
      prescriptionId: 'Prescription ID',
      patientId: 'Patient ID',
      pharmacyId: 'Pharmacy ID',
      status: 'Status',
      statusAll: 'All',
      statusSuccess: 'Success',
      statusFailed: 'Failed',
      search: 'Search',
      reset: 'Reset',
    },
    
    // Detail
    detail: {
      title: 'Log Detail',
      basicInfo: 'Basic Information',
      errorInfo: 'Error Information',
      noError: 'No Error',
    },
    
    // Messages
    messages: {
      loadFailed: 'Failed to load audit logs',
    },
  },
}

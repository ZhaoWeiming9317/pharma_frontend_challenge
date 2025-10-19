/**
 * Pharmacy detail management composable
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { pharmacyApi } from '@/api'
import type { Pharmacy, PharmacyListItem } from '@/types/pharmacy'

export const usePharmacyDetail = () => {
  const { t } = useI18n()
  const visible = ref(false)
  const loading = ref(false)
  const pharmacy = ref<Pharmacy | null>(null)

  /**
   * Fetch pharmacy detail by ID
   * @param id - Pharmacy ID
   */
  const fetchPharmacyDetail = async (id: string) => {
    loading.value = true
    try {
      const response = await pharmacyApi.getPharmacyById(id)
      pharmacy.value = response.data
    } catch (error) {
      ElMessage.error(t('pharmacy.messages.loadDetailFailed'))
      console.error('Failed to fetch pharmacy detail:', error)
    } finally {
      loading.value = false
    }
  }

  /**
   * Open dialog and fetch pharmacy detail
   * @param item - Pharmacy item to view
   */
  const open = async (item: PharmacyListItem) => {
    visible.value = true
    await fetchPharmacyDetail(item.id)
  }

  /**
   * Close dialog and reset state
   */
  const close = () => {
    visible.value = false
    pharmacy.value = null
  }

  return {
    visible,
    loading,
    pharmacy,
    open,
    close,
  }
}

import { useCallback } from 'react'

export function useCellClassPicker() {
  return useCallback((status: string | undefined) => {
    switch (status) {
      case 'yes':
        return 'cell-has-power'
      case 'no':
        return 'cell-no-power'
      case 'first':
        return 'cell-first-half'
      case 'second':
        return 'cell-second-half'
      default:
        return 'cell-no-data'
    }
  }, [])
}

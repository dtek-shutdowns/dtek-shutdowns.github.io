import { useKyivTime } from '../hooks/useKyivTime'
import data from '../data.json'
import { useScheduleData } from '../DataContext'
import { useDayPicker } from '../hooks/useDayPicker'
import { useCellClassPicker } from '../hooks/useCellClassPicker'
import ScheduleLegend from './ScheduleLegend'
import ShowTomorrowToggle from './ShowTomorrowToggle'
import './ScheduleTable.css'

interface ScheduleTableProps {
  groupKey: string
}

function ScheduleTable({ groupKey }: ScheduleTableProps) {
  const { scheduleData, loading, error } = useScheduleData()
  const hours = Array.from({ length: 24 }, (_, i) => {
    const start = String(i).padStart(2, '0')
    const end = String(i + 1).padStart(2, '0')
    return `${start}-${end}`
  })

  const now = useKyivTime()
  const currentHour = now.getHours()
  const currentMinute = now.getMinutes()
  const currentTimePercent = (currentMinute / 60) * 100

  const { showTomorrow, autoShowTomorrow, selectedDay, setShowTomorrow } =
    useDayPicker(scheduleData?.today, Object.keys(scheduleData?.data ?? {}), now)
  const getCellClass = useCellClassPicker()

  if (loading) {
    return (
      <div className="schedule-loading">
        <div className="spinner"></div>
        <p>{data.loading}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="schedule-error">
        <p>{data.error_loading}: {error}</p>
      </div>
    )
  }

  const groupSchedule = selectedDay !== undefined && selectedDay !== null
    ? scheduleData?.data?.[String(selectedDay)]?.[groupKey]
    : undefined

  return (
    <div className="schedule-table">
      <ShowTomorrowToggle
        checked={showTomorrow}
        autoShowTomorrow={autoShowTomorrow}
        onChange={setShowTomorrow}
      />
      
      <table className="desktop-table">
        <thead>
          <tr>
            <th colSpan={2}>{data.time_intervals}</th>
            {hours.map((hour) => (
              <th key={hour} scope="col">
                <div>{hour}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={2}>&nbsp;</td>
            {hours.map((hour, index) => (
              <td key={hour} className={getCellClass(groupSchedule?.[String(index + 1)])}>
                {index === currentHour && !showTomorrow && (
                  <div 
                    className="current-time-marker" 
                    style={{ left: `${currentTimePercent}%` }}
                  ></div>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <table className="mobile-table">
        <thead>
          <tr>
            <th>{data.time_intervals}</th>
            <th>{data.status}</th>
          </tr>
        </thead>
        <tbody>
          {hours.map((hour, index) => (
            <tr key={hour}>
              <td>{hour}</td>
              <td className={getCellClass(groupSchedule?.[String(index + 1)])}>
                {index === currentHour && !showTomorrow && !autoShowTomorrow && (
                  <div 
                    className="current-time-marker" 
                    style={{ top: `${currentTimePercent}%` }}
                  ></div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ScheduleLegend />
      
      {scheduleData?.update && (
        <div className="last-updated">
          {data.last_updated}: {scheduleData.update}
        </div>
      )}
    </div>
  )
}

export default ScheduleTable

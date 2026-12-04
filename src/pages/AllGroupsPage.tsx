import { useNavigate } from 'react-router-dom'
import data from '../data.json'
import { deleteCookie } from '../utils/cookieUtils'
import { useScheduleData } from '../DataContext'
import { useKyivTime } from '../hooks/useKyivTime'
import { useDayPicker } from '../hooks/useDayPicker'
import { useCellClassPicker } from '../hooks/useCellClassPicker'
import ScheduleLegend from '../components/ScheduleLegend'
import ShowTomorrowToggle from '../components/ShowTomorrowToggle'
import '../components/ScheduleTable.css'
import './AllGroupsPage.css'

const hours = Array.from({ length: 24 }, (_, index) => {
  const start = String(index).padStart(2, '0')
  const end = String(index + 1).padStart(2, '0')
  return `${start}-${end}`
})

function AllGroupsPage() {
  const { scheduleData, loading, error } = useScheduleData()
  const navigate = useNavigate()
  const now = useKyivTime()
  const currentHour = now.getHours()
  const currentTimePercent = (now.getMinutes() / 60) * 100

  const today = scheduleData?.today
  const { showTomorrow, autoShowTomorrow, selectedDay, setShowTomorrow } =
    useDayPicker(today, Object.keys(scheduleData?.data ?? {}), now)
  const getCellClass = useCellClassPicker()
  const selectedDayData = selectedDay !== null && selectedDay !== undefined
    ? scheduleData?.data?.[String(selectedDay)]
    : undefined
  const isTodaySelected = selectedDay !== null && selectedDay !== undefined
    && String(selectedDay) === String(today)

  const handleGoBack = () => {
    deleteCookie('selectedGroup18')
    navigate('/')
  }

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

  const groupEntries = Object.entries(data.groups)
  const mobileGroupRows = Array.from({ length: 3 }, (_, rowIndex) =>
    groupEntries.slice(rowIndex * 6, rowIndex * 6 + 6)
  )

  return (
    <div className="all-groups-page">
      <h1>{data.all_groups_schedule}</h1>

      <ShowTomorrowToggle
        checked={showTomorrow}
        autoShowTomorrow={autoShowTomorrow}
        onChange={setShowTomorrow}
      />

      <div className="all-groups-table-wrap">
        <table className="all-groups-table">
          <thead>
            <tr>
              <th scope="col">{data.group}</th>
              {hours.map((hour) => (
                <th key={hour} scope="col">
                  <span>{hour}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groupEntries.map(([groupKey, group]) => (
              <tr key={groupKey}>
                <th scope="row">{group.name}</th>
                {hours.map((hour, hourIndex) => (
                  <td
                    key={hour}
                    className={getCellClass(selectedDayData?.[groupKey]?.[String(hourIndex + 1)])}
                  >
                    {isTodaySelected && hourIndex === currentHour && (
                      <div
                        className="all-groups-current-time-marker"
                        style={{ left: `${currentTimePercent}%` }}
                      ></div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="all-groups-mobile-list">
        {mobileGroupRows.map((groups, rowIndex) => (
          <section className="all-groups-mobile-grid" key={rowIndex}>
            <div className="all-groups-mobile-header">
              {groups.map(([groupKey, group]) => (
                <span key={groupKey}>{group.name}</span>
              ))}
            </div>
            <div className="all-groups-mobile-matrix">
              {hours.map((hour, hourIndex) => (
                <div className="all-groups-mobile-hour-row" key={hour}>
                  <span className="all-groups-mobile-time-label">{hour}</span>
                  {groups.map(([groupKey, group]) => (
                    <div
                      className={`all-groups-mobile-cell ${getCellClass(selectedDayData?.[groupKey]?.[String(hourIndex + 1)])}`}
                      key={groupKey}
                      title={`${data.group} ${group.name}: ${hour}`}
                    >
                      {isTodaySelected && hourIndex === currentHour && (
                        <div
                          className="all-groups-mobile-current-time-marker"
                          style={{ top: `${currentTimePercent}%` }}
                        ></div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <ScheduleLegend />

      {scheduleData?.update && (
        <div className="last-updated">
          {data.last_updated}: {scheduleData.update}
        </div>
      )}

      <button onClick={handleGoBack}>{data.go_back}</button>
    </div>
  )
}

export default AllGroupsPage
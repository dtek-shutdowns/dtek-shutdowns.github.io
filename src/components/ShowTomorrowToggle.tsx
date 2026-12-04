import data from '../data.json'

interface ShowTomorrowToggleProps {
  checked: boolean
  autoShowTomorrow: boolean
  onChange: (checked: boolean) => void
}

function ShowTomorrowToggle({
  checked,
  autoShowTomorrow,
  onChange,
}: ShowTomorrowToggleProps) {
  if (autoShowTomorrow) {
    return null
  }

  return (
    <div className="schedule-controls">
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        {data.show_tomorrow}
      </label>
    </div>
  )
}

export default ShowTomorrowToggle

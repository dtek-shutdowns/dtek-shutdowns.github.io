import data from '../data.json'

function ScheduleLegend() {
  return (
    <div className="schedule-legend">
      <div className="legend-item">
        <div className="cell-has-power"></div>
        <span>{data.legend.has_power}</span>
      </div>
      <div className="legend-item">
        <div className="cell-no-power"></div>
        <span>{data.legend.no_power}</span>
      </div>
      <div className="legend-item">
        <div className="cell-first-half"></div>
        <span>{data.legend.no_power_first_half}</span>
      </div>
      <div className="legend-item">
        <div className="cell-second-half"></div>
        <span>{data.legend.no_power_second_half}</span>
      </div>
      <div className="legend-item">
        <div className="cell-no-data"></div>
        <span>{data.legend.no_data}</span>
      </div>
      <div className="legend-item">
        <div className="legend-time-marker"></div>
        <span>{data.legend.current_time}</span>
      </div>
    </div>
  )
}

export default ScheduleLegend

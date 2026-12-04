import { useNavigate } from 'react-router-dom'
import data from '../data.json'
import { setCookie } from '../utils/cookieUtils'
import { version } from '../../package.json'
import { useSelectGroup } from '../hooks/useSelectGroup'

interface HomePageProps {
  groupKeys: string[]
}

function HomePage({ groupKeys }: HomePageProps) {
  const navigate = useNavigate()
  useSelectGroup(groupKeys)

  const handleGroupClick = (key: string) => {
    setCookie('selectedGroup18', key)
    navigate(`/${data.groups[key as keyof typeof data.groups].name}`)
  }

  const handleAllGroupsClick = () => {
    navigate('/all-groups')
  }

  return (
    <div>
      <h1>{data.home_title}</h1>
      <div className="group-selection">
        {groupKeys.map((key) => (
          <button key={key} onClick={() => handleGroupClick(key)}>
            {data.group} {data.groups[key as keyof typeof data.groups].name}
          </button>
        ))}
        <button className="all-groups-button" onClick={handleAllGroupsClick}>
          {data.all_groups}
        </button>
      </div>
      <div className="app-version">{data.version} {version}</div>
    </div>
  )
}

export default HomePage

import { HashRouter, Navigate, Routes, Route } from 'react-router-dom'
import './App.css'
import data from '../data.json'
import HomePage from '../pages/HomePage'
import GroupPage from '../pages/GroupPage'
import AllGroupsPage from '../pages/AllGroupsPage'
import { DataProvider } from '../DataContext'
import { legacyGroupMigration } from '../hooks/useSelectGroup'

const groupKeys = Object.keys(data.groups)
const legacyRoutes = {
  ...Object.fromEntries(groupKeys.map((key) => [key, key])),
  ...legacyGroupMigration,
}

function App() {
  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage groupKeys={groupKeys} />} />
          {groupKeys.map((key) => (
            <Route
              key={key}
              path={`/${data.groups[key as keyof typeof data.groups].name}`}
              element={<GroupPage groupKey={key} />}
            />
          ))}
          {Object.entries(legacyRoutes).map(([oldKey, newKey]) => (
            <Route
              key={`legacy-${oldKey}`}
              path={`/${oldKey}`}
              element={
                <Navigate
                  replace
                  to={`/${data.groups[newKey as keyof typeof data.groups].name}`}
                />
              }
            />
          ))}
          <Route path="/all-groups" element={<AllGroupsPage />} />
        </Routes>
      </HashRouter>
    </DataProvider>
  )
}

export default App

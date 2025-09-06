import './App.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './interface/router'
function App() {
  return (
    <>
      <div className="App   bg-white dark:text-slate-100 darkBg  ">
              <RouterProvider router={router} />
            </div>
    </>
  )
}

export default App

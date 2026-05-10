import Navbar from '../components/Navbar'
import Dashboard from '../components/Dashboard'
import CameraMonitor from '../components/CameraMonitor'
import HealthChart from '../components/HealthChart'

function Home() {

  return (
    <div>

      <Navbar />

      <div style={{padding:"20px"}}>

        <h1>
          AI Powered Healthcare Dashboard
        </h1>

        <Dashboard />

        <CameraMonitor />

        <HealthChart />

      </div>

    </div>
  )
}

export default Home
import VitalCard from './VitalCard'

function Dashboard() {

  return (
    <div style={{
      display:"flex",
      gap:"20px",
      marginTop:"20px"
    }}>

      <VitalCard
        title="Heart Rate"
        value="78 BPM"
      />

      <VitalCard
        title="SpO2"
        value="98%"
      />

      <VitalCard
        title="Respiratory Rate"
        value="16/min"
      />

    </div>
  )
}

export default Dashboard
function CameraMonitor() {
  return (
    <div style={{
      background:"white",
      padding:"20px",
      marginTop:"20px",
      borderRadius:"10px"
    }}>
      <h3>Camera Monitoring</h3>

      <video
        width="400"
        height="300"
        controls
      >
      </video>
    </div>
  )
}

export default CameraMonitor
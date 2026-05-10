function VitalCard({title,value}) {
  return (
    <div style={{
      background:"white",
      padding:"20px",
      borderRadius:"10px",
      width:"200px",
      boxShadow:"0 2px 5px gray"
    }}>
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  )
}

export default VitalCard
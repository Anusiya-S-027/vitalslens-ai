exports.getVitals = (req,res)=>{

  res.json({
    heartRate:"78 BPM",
    spo2:"98%",
    respiratoryRate:"16/min"
  })

}
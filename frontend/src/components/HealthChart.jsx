import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'

const data = [
  {day:'Mon',heart:75},
  {day:'Tue',heart:78},
  {day:'Wed',heart:80},
  {day:'Thu',heart:76}
]

function HealthChart() {
  return (

    <LineChart
      width={500}
      height={300}
      data={data}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="day" />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="heart"
      />

    </LineChart>
  )
}

export default HealthChart
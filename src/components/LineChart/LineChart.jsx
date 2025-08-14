/*
import React, { useEffect, useState } from "react";
import Chart from "react-google-charts";

const LineChart=({historicalData})=>{

const [data,setData] = useState([["Date","Prices"]])

useEffect(()=>{
    let dataCopy=[["Date","Prices"]];
    if(historicalData.prices){
        historicalData.prices.map((item)=>{
            dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0,-5)}`,item[1]])
        })
        setData(dataCopy);
    }
},[historicalData])

    return(
        <Chart
            chartType='LineChart'
            data={data}
            height="100%"
            legendToggle
        />
    )
}

export default LineChart
*/
import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useContext } from "react";
import { CoinContext } from "../../context/CoinContext";

const PriceChart = ({ historicalData }) => {
  const [data, setData] = useState([]);
  const { currency } = useContext(CoinContext);

  useEffect(() => {
    if (historicalData?.prices) {
      const formatted = historicalData.prices.map((item) => ({
        date: new Date(item[0]).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        price: item[1],
      }));
      setData(formatted);
    }
  }, [historicalData]);

  return (
    <div style={{ width: "100%", height: 300 }}>  
      <ResponsiveContainer>
        <LineChart data={data}
          margin={{ top: 20, right: 30, left: 27, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis
          domain={["auto", "auto"]}
          tickFormatter={(value) => {
          if (currency.name === "inr") {
          if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)} Cr`;
          if (value >= 1e5) return `₹${(value / 1e5).toFixed(2)} L`;
          return `₹${value.toLocaleString("en-IN")}`;
          }
          return `${currency.symbol}${value.toLocaleString("en-US")}`;
          }}/>
          <Tooltip />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#8884d8"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
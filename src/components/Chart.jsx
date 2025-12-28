import React, { useContext, useLayoutEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { CryptoContext } from "../context/CryptoContext";

function CustomTooltip({ payload, label, active, currency = "usd" }) {
  if (active && payload && payload.length > 0) {
    return (
      <div className="custom-tooltip">
        <p className="label text-xm text-cyan">
          {`${label} : ${new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency,
            minimumFractionDigits: 5,
          }).format(payload[0].value)}`}
        </p>
      </div>
    );
  }

  return null;
}

const ChartComponent = ({ data, currency, type }) => {
  return (
    <ResponsiveContainer height={"90%"}>
      <LineChart width={600} height={300} data={data}>
        <Line dataKey={type} strokeWidth={"1px"} />
        <XAxis dataKey="date" hide />
        <CartesianGrid stroke="#323232" />
        <YAxis dataKey={type} hide domain={["auto", "auto"]} />
        <Tooltip
          content={<CustomTooltip currency={currency} />}
          cursor={false}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend />
      </LineChart>
    </ResponsiveContainer>
  );
};

const Chart = ({ id }) => {
  const [chartData, setChartData] = useState([]);
  const { currency } = useContext(CryptoContext);
  const [type, setType] = useState("prices");
  const [days, setDays] = useState(7);

  useLayoutEffect(() => {
    const getChartData = async (id) => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=${currency}&days=${days}&interval=daily`
        );
        const data = await response.json();

        const convertedData = data[type].map((item) => ({
          date: new Date(item[0]).toLocaleDateString(),
          [type]: item[1],
        }));

        setChartData(convertedData);
      } catch (error) {
        console.error(error);
        setChartData([]);
      }
    };

    getChartData(id);
  }, [id, type, days, currency]);

  return (
    <div className="w-full h-[60%]">
      <ChartComponent data={chartData} currency={currency} type={type} />
      <div className="flex flex-wrap">
        {["prices", "market_caps", "total_volumes"].map((val) => (
          <button
            key={val}
            className={`text-sm py-0.5 px-1.5 ml-2 bg-opacity-25 rounded capitalize ${
              type === val ? "bg-cyan text-cyan" : "bg-gray-200 text-gray-100"
            }`}
            onClick={() => setType(val)}
          >
            {val.replace("_", " ")}
          </button>
        ))}

        {[7, 14, 30].map((d) => (
          <button
            key={d}
            className={`text-sm py-0.5 px-1.5 ml-2 bg-opacity-25 rounded capitalize ${
              days === d ? "bg-cyan text-cyan" : "bg-gray-200 text-gray-100"
            }`}
            onClick={() => setDays(d)}
          >
            {d}d
          </button>
        ))}
      </div>
    </div>
  );
};

export default Chart;

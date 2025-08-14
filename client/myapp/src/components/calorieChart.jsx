import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const CalorieChart = ({ chartPeriod, chartData }) => {

    console.log('Chart props:', { chartPeriod, chartData });
  if (!chartData || !chartData[chartPeriod] || chartData[chartPeriod].length === 0) {
    return <div className="no-data">No data available for the selected period</div>;
  }

  const labels =
    chartPeriod === "Daily"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : chartPeriod === "Weekly"
      ? Array.from({ length: chartData[chartPeriod].length }, (_, i) => `Week ${i + 1}`)
      : Array.from({ length: chartData[chartPeriod].length }, (_, i) => `Month ${i + 1}`);

  const data = {
    labels,
    datasets: [
      {
        label: "Calories",
        data: chartData[chartPeriod],
        borderColor: "#f97316",
        backgroundColor: "rgba(249, 115, 22, 0.2)",
        pointBackgroundColor: "#f97316",
        pointRadius: 5,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        ticks: { 
          color: '#fff',
          font: {
            size: 18
          }
        },
        grid: { 
          color: 'rgba(255, 255, 255, 0.1)'
        },
      },
      y: {
        ticks: { 
          color: '#fff',
          font: {
            size: 18
          }
        },
        grid: { 
          color: 'rgba(255, 255, 255, 0.1)'
        },
      },
    },
    elements: {
      line: {
        borderWidth: 3
      }
    }
  };

  return (
    <div className="calorie-chart-container"    style={{width: '100%',height:500,minHeight:400 }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default CalorieChart;
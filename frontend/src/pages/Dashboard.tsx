import React, { useState, useEffect } from "react";
import axios from "axios";
import { StateDropdown } from "../components/StateDropdown";
import { DateRangePicker } from "../components/DateRangePicker";
import { Card, Row, Col } from "react-bootstrap";
import { Bar, Doughnut } from "react-chartjs-2";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Height } from "@mui/icons-material";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const Dashboard: React.FC = () => {
  const [state, setState] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [stats, setStats] = useState<any>({
    totals: {
      totalSales: 0,
      totalQuantity: 0,
      totalProfit: 0,
      totalDiscount: 0,
    },
  });

  type DashboardResponse = {
    status: boolean;
    result: {
      state: string;
      dateRange: { startDate: string; endDate: string };
      totals: {
        totalSales: number;
        totalQuantity: number;
        totalProfit: number;
        totalDiscount: number;
      };
    };
    msg: string;
  };

  const getData = async () => {
    try {
      const apiResponse = await axios.get<DashboardResponse>(
        `http://localhost:3001/api/dashboard?state=${state}&startDate=${fromDate}&endDate=${toDate}`
      );
      if (apiResponse.data.status) {
        setStats(apiResponse.data.result);
      }
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    }
  };

  useEffect(() => {
    getData();
  }, [state, fromDate, toDate]);

  type StateDateRangeResponse = {
    status: boolean;
    msg: string;
    result: { state: string; minDate: string; maxDate: string };
  };

  const getStateBaseDateRange = async () => {
    try {
      const apiResponse = await axios.get<StateDateRangeResponse>(
        `http://localhost:3001/api/state-dates/${state}`
      );
      if (apiResponse.data.status) {
        setFromDate(apiResponse.data.result.minDate);
        setToDate(apiResponse.data.result.maxDate);
      }
    } catch (error) {
      console.error("Error fetching state date range", error);
    }
  };

  useEffect(() => {
    if (state) getStateBaseDateRange();
  }, [state]);

  // Sample chart data
  const salesData = {
    labels: [
      "Auburn",
      "Decatur",
      "Florence",
      "Hoover",
      "Huntsville",
      "Mobile",
      "Montgomery",
      "Tuscaloosa",
    ],
    datasets: [
      {
        label: "Sales by city",
        data: [35, 50, 30, 52, 70, 45, 62, 30],
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };
  const salesOptions = {
    indexAxis: "y" as const, // horizontal bars
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
    },
    scales: {
      x: {
        min: 0,
        max: 100, // 👈 set max value here
        ticks: {
          stepSize: 10, // optional, for cleaner steps
        },
      },
    },
  };
  const doughnutData = {
    labels: ["Furniture", "Office Supplies", "Technology"],
    datasets: [
      {
        label: "Sales Share",
        data: [55, 30, 15],
        backgroundColor: [
          "rgba(54, 162, 235, 0.8)", // Blue
          "rgba(255, 99, 132, 0.8)", // Red
          "rgba(255, 206, 86, 0.8)", // Yellow
        ],
        borderWidth: 0, // No border for clean look
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: "#000", // White legend text for dark background
          font: { size: 12 },
        },
      },
    },
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Sales Overview</h2>
      {/* Filters */}
      <Row className="mb-4">
        <Col md={4}>
          <StateDropdown onChange={setState} />
        </Col>
        <Col md={8}>
          <DateRangePicker
            fromDate={fromDate}
            toDate={toDate}
            onChange={(f, t) => {
              setFromDate(f);
              setToDate(t);
            }}
          />
        </Col>
      </Row>

      {/* Top 4 cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Sales</Card.Title>
              <h4>${parseFloat(stats.totals.totalSales).toFixed(2)}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Quantity Sold</Card.Title>
              <h4>{parseInt(stats.totals.totalQuantity)}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Discount %</Card.Title>
              <h4>{parseFloat(stats.totals.totalDiscount).toFixed(2)}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Profit</Card.Title>
              <h4>${parseFloat(stats.totals.totalProfit).toFixed(2)}</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Graphs */}
      <Row>
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body style={{ height: "350px" }}>
              <Card.Title>Sales By City</Card.Title>
              <Bar data={salesData} options={salesOptions} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body style={{ height: "350px" }}>
              <Card.Title>Sales Share by Category</Card.Title>
              <div style={{ height: "100%" }}>
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

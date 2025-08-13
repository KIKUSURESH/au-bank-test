import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { Sale } from "../types";

// Load sales data once
const salesFile = path.join(__dirname, "../../sales.json");
const salesData: Sale[] = JSON.parse(fs.readFileSync(salesFile, "utf8"));

//Get list of states
export const getStates = (req: Request, res: Response) => {
  try {
    const states = [...new Set(salesData.map((item) => item.State))].sort();
    res.json({ status: true, msg: "state list", result: states });
  } catch (error) {
    res.json({ status: false, msg: "server error", result: null });
  }
};

// Get min & max dates for a state
export const getStateDates = (req: Request, res: Response) => {
  try {
    const state = req.params.state.toLowerCase();
    const filtered = salesData.filter(
      (item) => item.State.toLowerCase() === state
    );

    if (!filtered.length) {
      return res.status(404).json({ error: "State not found" });
    }

    const dates = filtered.map((item) => new Date(item["Order Date"]));
    const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));

    res.json({
      status: true,
      msg: "state wise date range",
      result: {
        state,
        minDate: minDate.toISOString().split("T")[0],
        maxDate: maxDate.toISOString().split("T")[0],
      },
    });
  } catch (error) {
    res.json({ status: false, msg: "server error", result: null });
  }
};

// 3️⃣ Dashboard data (by State & Date Range, with Total Discount)
export const getDashboardData = (req: Request, res: Response) => {
  try {
    const state = String(req.query.state);
    const start = new Date(req.query.startDate as string);
    const end = new Date(req.query.endDate as string);

    const filtered = salesData.filter((item) => {
      const orderDate = new Date(item["Order Date"]);
      return (
        item.State.toLowerCase() === state.toLowerCase() &&
        orderDate >= start &&
        orderDate <= end
      );
    });

    if (!filtered.length) {
      return res
        .status(404)
        .json({ error: "No data found for given criteria" });
    }

    const totalSales = filtered.reduce(
      (sum, item) => sum + (item.Sales || 0),
      0
    );
    const totalQuantity = filtered.reduce(
      (sum, item) => sum + (item.Quantity || 0),
      0
    );
    const totalProfit = filtered.reduce(
      (sum, item) => sum + (item.Profit || 0),
      0
    );
    const totalDiscount = filtered.reduce(
      (sum, item) => sum + (item.Discount || 0),
      0
    );

    res.json({
      status: true,
      result: {
        state,
        dateRange: {
          startDate: start.toISOString().split("T")[0],
          endDate: end.toISOString().split("T")[0],
        },
        totals: {
          totalSales,
          totalQuantity,
          totalProfit,
          totalDiscount,
        },
      },
      msg: "dashboard data",
    });
  } catch (error) {
    res.json({ status: false, msg: "dashboard error", result: null });
  }
};

import axios from "axios";
import { useContext, useState } from "react";
import { userContext } from "../Providers";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { queryClient } from "../index";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Loading from "./Loading";
import useFetchData, { fetchExpenseData } from "./useFetchData";
import "./expenseStyling.css";
import { Box, Button, MenuItem, TextField } from "@mui/material";
export default function Expenses() {
  const [category, setCategory] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterData, setFilterData] = useState("");

  //Improve readability in the UI
  //modify this componenst such that
  //get only neede user data initially
  //on filters try getting the filtered data directly from the API if possible
  const { uid, current, setCurrent, sumExpenses, setSumExpenses } =
    useContext(userContext);
  const { data, isLoading, error } = useFetchData(
    "uid",
    { uid },
    fetchExpenseData,
    uid
  );
  if (isLoading) {
    return (
      <>
        <Loading />
      </>
    );
  }
  if (error) {
    return (
      <>
        <div>{error.msg}</div>
        <h2>Error....</h2>
      </>
    );
  }
  function filterExpensesByCategoryAndDate(event) {
    event.preventDefault();
    let dataSortByCategory = data;
    let dataSortByCategoryAndCategory;
    if (category) {
      dataSortByCategory = data.filter((expense) => {
        return expense.category === category;
      });
    }
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start && expenseDate <= end;
      });
    } else if (startDate) {
      const start = new Date(startDate);
      //start.setHours(0, 0, 0, 0);
      dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start;
      });
    } else if (endDate) {
      const end = new Date(endDate);
      dataSortByCategoryAndCategory = dataSortByCategory.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate <= end;
      });
    } else {
      dataSortByCategoryAndCategory = dataSortByCategory;
    }
    setFilterData(dataSortByCategoryAndCategory);
  }

  const deleteExpense = async (expenseId, amount) => {
    if (expenseId) {
      await axios.delete(`http://localhost:5000/expenses/${expenseId}`);
      const numberSumExpenses = sumExpenses - amount;
      const numberCurrent = current + amount;
      await axios.patch(`http://localhost:5000/users/${uid}`, {
        sumExpenses: Number(numberSumExpenses),
        current: Number(numberCurrent),
      });
      setCurrent(numberCurrent);
      setSumExpenses(numberSumExpenses);
      queryClient.invalidateQueries(["expenses", uid]); // Refresh data
    }
  };
  const expenseToShow = Array.isArray(filterData)
    ? filterData
    : Array.isArray(data)
    ? data
    : [];
  return (
    <>
      <div className="expense-container">
        <div className="expense-left-container">
          <div className="expense-form-container">
            <form
              className="expense-forms"
              onSubmit={filterExpensesByCategoryAndDate}
            >
              <div className="styleForMoney">
                Balance : <span> ₹ {current}</span>
              </div>
              <div className="styleForMoney">
                Total Expenses : <span> ₹ {sumExpenses}</span>
              </div>
              <div>
                <TextField
                  select
                  label="Enter the Category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  fullWidth
                >
                  <MenuItem value="investment">Investment</MenuItem>
                  <MenuItem value="travelling">Travelling</MenuItem>
                  <MenuItem value="food">Food</MenuItem>
                  <MenuItem value="grocery">Grocery</MenuItem>
                  <MenuItem value="shopping">Shopping</MenuItem>
                  <MenuItem value="emi">Emi</MenuItem>
                  <MenuItem value="entertainment">Entertainment</MenuItem>
                  <MenuItem value="vacation">Vacation</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </TextField>
              </div>

              <div>
                <TextField
                  label="Enter the Start Date"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  fullWidth
                />
              </div>

              <div>
                <TextField
                  label="Enter the End Date"
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                  fullWidth
                />
              </div>

              <div>
                <Button type="submit" variant="contained" color="primary">
                  SUBMIT
                </Button>
              </div>
            </form>
            {/* <form onSubmit={filterExpensesByCategoryAndDate}>
              <div>
                <label htmlFor="category">Enter the Category</label>
                <select
                  id="category"
                  onChange={(event) => {
                    setCategory(event.target.value);
                  }}
                >
                  <option value="">Sort By Category</option>
                  <option value="investment">Investment</option>
                  <option value="travelling">Travelling</option>
                  <option value="food">Food</option>
                  <option value="grocery">Grocery</option>
                  <option value="shopping">Shopping</option>
                  <option value="emi">Emi</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="vacation">Vacation</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="startDate">Enter the Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  placeholder="mm/dd/yyyy"
                  value={startDate}
                  onChange={(event) => {
                    setStartDate(event.target.value);
                  }}
                />
              </div>
              <div>
                <label htmlFor="endDate">Enter the End Date</label>
                <input
                  type="date"
                  id="endDate"
                  placeholder="mm/dd/yyyy"
                  value={endDate}
                  onChange={(event) => {
                    setEndDate(event.target.value);
                  }}
                />
              </div>
              <div>
                <button type="submit">SUBMIT</button>
              </div>
            </form> */}
          </div>
        </div>
        <div className="expense-right-container">
          {expenseToShow &&
            expenseToShow.map((expense) => (
              <div style={{ marginBottom: "35px" }}>
                <Accordion key={expense.id}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <span>{expense.customCategory || expense.category}</span>
                    <span> {expense.amount}</span>
                    <span>{expense.date}</span>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      <strong>Title:</strong> {expense.title} <br />
                      <strong>Date:</strong> {expense.date} <br />
                    </Typography>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => deleteExpense(expense.id, expense.amount)}
                      sx={{ mt: 1 }}
                    >
                      Delete
                    </Button>
                  </AccordionDetails>
                </Accordion>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}

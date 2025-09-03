import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../index";

const deleteExpense = async (expenseId, amount) => {
        if (expenseId) {
            await axios.delete(`http://localhost:5000/expenses/${expenseId}`);
            const numberSumExpenses = sumExpenses - amount;
            const numberCurrent = current + amount;
            await axios.patch(`http://localhost:5000/users/${uid}`, {
                "sumExpenses": Number(numberSumExpenses),
                "current": Number(numberCurrent)
            })
            setCurrent(numberCurrent);
            setSumExpenses(numberSumExpenses);
            queryClient.invalidateQueries(["expenses", uid]); // Refresh data
        }

    }

// Do we need the params in below function?
const useDeleteExpense=(expenseId,amount)=>{
  return useMutation({
    mutationFn:deleteExpense
  })
}
export default useDeleteExpense;
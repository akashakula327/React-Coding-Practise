import { Component } from "react";
import './index.css'
import {formatAmount} from '../../formatAmount'

class MoneyDetails extends Component {
    render () {
        const {moneyDetailsList, transactionsList} = this.props;
        const {id, name} = moneyDetailsList;
        // Calculate expenses
        const expenseList = transactionsList.filter(each => {
            return each.transactionType === "Expense"
        })

        let totalExpenses = 0;

        expenseList.forEach(each => {
            totalExpenses = totalExpenses + each.amountInPaise
        })

        // Calculate income
        const incomeList = transactionsList.filter(each => {
            return each.transactionType === "Income"
        })

        let totalIncome = 0;

        incomeList.forEach(each => {
            totalIncome = totalIncome + each.amountInPaise
        })

        // Calculate balance
        const totalBalance = totalIncome - totalExpenses;

        // Select the amount to display
        let displayAmount = 0;

        if (name === "Balance") {
            displayAmount = totalBalance
        } else if (name === "Income") {
            displayAmount = totalIncome
        } else if (name === "Expenses") {
            displayAmount = totalExpenses
        }
        return (
            <div className="summary-container" id={id}>
                <div className="balance-card">
                    <h2>{name}</h2>
                    <h1>{formatAmount(displayAmount)}</h1>
                </div>
            </div>
        )
    }
}

export default MoneyDetails
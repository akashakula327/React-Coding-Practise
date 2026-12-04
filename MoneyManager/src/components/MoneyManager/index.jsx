import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import bannerImage from '../../assets/bannerimage.svg'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'


const moneyDetailsList =[
    {
        id:1,
        name:"Balance"
    },
    {
        id:2,
        name:"Income"
    },
        {
            id:3,
            name:"Expenses"
    }
]

const storageKey = 'pocketflow.transactions'

function loadTransactions() {
    try {
        const transactions = JSON.parse(window.localStorage.getItem(storageKey))
        return Array.isArray(transactions) ? transactions : []
    } catch {
        return []
    }
}
class MoneyManager extends Component {
    state = {
        transactionsList:loadTransactions(),
        title:"",
        amount:"",
        transactionType:"Income",
        formError:"",
        storageError:""
    }

    saveTransactions = () => {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(this.state.transactionsList))
            if (this.state.storageError) this.setState({storageError:""})
        } catch {
            this.setState({storageError:"Transactions could not be saved in this browser."})
        }
    }

    onSubmitForm = (event)=> {
        event.preventDefault()
        const {title,amount,transactionType} = this.state
        const normalizedAmount = amount.trim()
        const amountInPaise = Math.round(Number(normalizedAmount) * 100)

        if (!title.trim() || !/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(normalizedAmount)
            || !Number.isSafeInteger(amountInPaise) || amountInPaise <= 0) {
            this.setState({formError:"Enter a title and a positive amount with up to two decimal places."})
            return
        }

        const newTransactionItem = {
            id:uuidv4(),
            title:title.trim(),
            amountInPaise,
            transactionType
        }

        this.setState(prevState => ({
            transactionsList:[...prevState.transactionsList,newTransactionItem],
            title:"",
            amount:"",
            transactionType:"Income",
            formError:""
        }), this.saveTransactions)
    }
    onChangeTitle = (event) => {
        const title = event.target.value;

        this.setState({
            title:title
        })
    }
    onChangeAmount = (event) => {
        const amount = event.target.value;

        this.setState({
            amount:amount
        })
    }
    onChangeTransactionType = (event) => {
        const transactionType = event.target.value;

        this.setState({
            transactionType:transactionType
        })
    }
    onDeleteTransaction = (id) => {
        this.setState(prevState => ({
            transactionsList:prevState.transactionsList.filter(each => each.id !== id)
        }), this.saveTransactions)
    }
    render () {
        const {transactionsList,title,amount,transactionType,formError,storageError} = this.state;
        const transactionsCount = transactionsList.length;
        return(
            <div className='background'>
                <div className='dashboard-container'>
                <div className='navbar'>
                    <div className='logo-container'>
                        <h1>PocketFlow</h1>
                        <p className='profile-icon'>A</p>
                    </div>
                </div>
                <div className='welcome-banner'>
                    <div className='banner-content'>
                        <h2>YOUR FINANCIAL JOURNEY</h2>
                        <h1 className='banner-heading'>Make every rupee count.</h1>
                        <p className='banner-description'>Track your income, manage expenses and take control of your money.</p>
                        <h3 className='banner-tagline'>Smart money management</h3>
                    </div>
                    <img  src={bannerImage} className='banner-image' alt='banner image'/>
                </div>
                <div className='summary-container'>
                    {moneyDetailsList.map(each=> {
                        return <MoneyDetails key={each.id} moneyDetailsList={each} transactionsList={transactionsList}/>
                    })}
                </div>
                <div className='transactions-container'>
                    <div className='transaction-form-container'>
                        <h1>New Transaction</h1>
                        <p>Record your income or expenses.</p>
                        <form onSubmit={this.onSubmitForm}>
                            <label htmlFor='transaction-title'>Transaction title</label>
                            <input id='transaction-title' type='text' required value={title} onChange={this.onChangeTitle} placeholder='e.g. Grocery shopping' className='title-input'/>
                            <label htmlFor='transaction-amount'>Amount (₹)</label>
                            <input id='transaction-amount' type='text' inputMode='decimal' required value={amount} onChange={this.onChangeAmount} placeholder='0.00' className='amount-input'/>
                            <label htmlFor='transaction-type'>Transaction type</label>
                            <select id='transaction-type' value={transactionType} onChange={this.onChangeTransactionType}>
                                <option value="Income">Income</option>
                                <option value="Expense">Expense</option>
                            </select>
                            {formError && <p role='alert'>{formError}</p>}
                            <button type='submit'>+ Add transaction</button>
                        </form>
                    </div>
                    <div className='history-container'>
                        <h1>Recent activity</h1>
                        <p>{transactionsCount} transactions</p>
                        {storageError && <p role='alert'>{storageError}</p>}
                        {transactionsList.map(each=> {
                            return <TransactionItem key={each.id} onDeleteTransaction={this.onDeleteTransaction} transactionsList={each}/>
                        })}
                    </div>
                </div>
                </div>
            </div>
        )
    }
}

export default MoneyManager

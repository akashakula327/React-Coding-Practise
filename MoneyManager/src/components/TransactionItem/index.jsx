import {Component} from 'react'
import './index.css'
import {formatAmount} from '../../formatAmount'
import {Trash2,ArrowUpRight,ArrowDownLeft} from 'lucide-react'

class TransactionItem extends Component {
    onClickDelete = () => {
        const {transactionsList,onDeleteTransaction} = this.props;
        const {id} = transactionsList;
        onDeleteTransaction(id)
    }
    render () {
        const {transactionsList} = this.props;
        const {id,title,amountInPaise,transactionType} = transactionsList;
        return(
            <div id={id} className='transaction-item'>
                {transactionType==="Income" ? <ArrowUpRight style={{color:"#059669"}}/> : <ArrowDownLeft style={{color:"#e11d48"}}/>}
                <div>
                <h2>{title}</h2>
                <p>{transactionType}</p>
                {transactionType==="Income" ? <h2 style={{color:"#059669"}}>{formatAmount(amountInPaise)}</h2> : <h2 style={{color:"#e11d48"}}>{formatAmount(amountInPaise)}</h2>}
                </div>
                <button type='button' className='transaction-item-delete' aria-label={`Delete ${title}`} onClick={this.onClickDelete}>
                    <Trash2 size={18} aria-hidden='true'/>
                </button>
            </div>
        )
    }
}


export default TransactionItem;
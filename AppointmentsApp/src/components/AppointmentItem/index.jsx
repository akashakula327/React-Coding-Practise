import {Component} from 'react'
import { parse, format } from 'date-fns';
import './index.css'

class AppointmentItem extends Component {
    onImportant = ()=> {
        const {appointmentsList,onMakeImportant} = this.props;
        const {id} = appointmentsList;

        onMakeImportant(id)
        
    }
    render () {
        const {appointmentsList} = this.props;
        const {id,title,date,isImp} = appointmentsList;
        const newDate = parse(date, 'yyyy-MM-dd', new Date());
        const formattedDate = format(newDate, 'EEEE, d MMMM yyyy');
        const day = format(newDate, 'dd')
        return(
            <div className='row appointment-item' id={id}>
                <div className='row'>
                <h1>{day}</h1>
                <div className='column'>
                <h1>{title}</h1>
                <h1>{formattedDate}</h1>
                </div>
                </div>
                <button onClick={this.onImportant}className={isImp?'appointment-item-button appointment-item-starred':'appointment-item-button'}>imp</button>
            </div>
        )
    }
}

export default AppointmentItem
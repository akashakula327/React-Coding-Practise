import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'
import AppointmentItem from '../AppointmentItem'

const initialAppointmentsList = []

class AppointmentApp extends Component {
    state = {
        appointmentsList:initialAppointmentsList,
        title:"",
        date:"",
        presentTab:"All"
    }
    onChangeTitle = (event) => {
        const title = event.target.value;
        
        this.setState({
            title:title
        })
    }
    onChangeDate = (event) => {
        const date = event.target.value;
        
        this.setState({
            date:date
        })
    }
    onSubmitForm = (event) => {
        event.preventDefault()
        const {title,date} = this.state;
        const newAppointment = {
            id:uuidv4(),
            title:title,
            date:date,
            isImp:false
        }
        this.setState(prevState=>({
            appointmentsList:[...prevState.appointmentsList,newAppointment]
        }))
        this.setState({
            title:"",
            date:""
        })
    }
    onMakeImportant = (id) => {
        const{appointmentsList}= this.state;

        this.setState(prevState=>({
            appointmentsList:prevState.appointmentsList.map(each=> {
                if(each.id===id) {
                    return {...each,isImp:!each.isImp}
                }
                return each
            })
        }))
    }
    getStarredAppointments = () => {
        this.setState({
            presentTab:"Starred"
        })
    }
    getAllAppointments = () => {
        this.setState({
            presentTab:"All"
        })
    }
    render () {
        const {appointmentsList} = this.state;
        const {title,date,presentTab} = this.state;
        const appointmentCount = appointmentsList.length;
        const starredAppointments = appointmentsList.filter(each=> {
            return each.isImp
        })
        const starredAppointmentsCount = starredAppointments.length;
        return(
            <div className='background'>
                <div className='row'>
                <div className='form-container'>
                    <h1>Plan your next appointment</h1>
                    <p>Stay organized, one appointment at a time.</p>
                    <form onSubmit={this.onSubmitForm}>
                        <p>Appointment title</p>
                        <input type='text' onChange={this.onChangeTitle} value={title}/>
                        <p>Schedule date</p>
                        <input type='date' onChange={this.onChangeDate} value={date}/>
                        <br/>
                        <button type="submit">+ Add Appointment</button>
                    </form>
                </div>

                <div className='image-container'>
                    <img className='appointment-image' src='https://images.openai.com/static-rsc-4/7qfJaf16DqX9eUDpmv7wD6HanXNxQIaVFGpO2oTGCKTc58U_9Bfgp9JMYTTZiYiJ5nkSSOVGPOPBgk-VHkTc2jry_BNHui-Ivi8A5V7NvB1ysa3GrsRfk_D2Hbc8cLDyHdspYcDtI9N_3xKgcpVvUz3xgJ78qCxl8pq8w0iTOInKLk5KdbFXTstwtKDVT5PE?purpose=fullsize'/>
                    <p>A little planning goes a long way.</p>
                </div>
                </div>
                <div className='row'>
                    <div className='appointments-count-container'>
                        <p>Total appointments</p>
                        <h1>{appointmentCount}</h1>
                    </div>
                    <div className='appointments-count-container'>
                        <p>Starred appointments</p>
                        <h1>{starredAppointmentsCount}</h1>
                    </div>
                </div>
                <div className='appointments'>
                    <div className='row'>
                    <h2>Your Schedule</h2>
                    <p onClick={this.getAllAppointments} className={presentTab === "All" ? "active" : ""}>All</p>
                    <p onClick={this.getStarredAppointments} className={presentTab === "Starred" ? "active" : ""}>Starred</p>
                    </div>
                    {presentTab==="All"?
                    appointmentsList.map(each=> {
                        return <AppointmentItem appointmentsList={each} onMakeImportant={this.onMakeImportant}/>
                    })
                    :starredAppointments.map(each=> {
                        return <AppointmentItem appointmentsList={each} onMakeImportant={this.onMakeImportant}/>
                    })
                    }
                </div>
            </div>
        )
    }
}

export default AppointmentApp
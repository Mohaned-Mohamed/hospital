import React from 'react'
import {useReducer, useRef} from 'react'

//هنا ممكن اعمل الarray فاضية عادي ك initialValue.
const initialState = [
    {id: 1, name: "ahmed", age: 20, service:"Cardiology", time:{hours: 10, minutes: 30}, isConfirmed: false},
    {id: 2, name: "ali", age: 25, service:"Neurology", time:{hours: 11, minutes: 0}, isConfirmed: false}
]

//in this function we will defined the actions that we will do on the state like add, delete, update, confirm, etc.
const reducer = (state, action) => {
    switch(action.type){
        case "CREATE":
            return [...state, {
                id:crypto.randomUUID(),// this will generate a random id for each new appointment
                name: action.payload.name,
                service: action.payload.service,
                time:{hours:action.payload.hour,
                      day: action.payload.day},
                isConfirmed: false
            }]
            case "UPDATE":
                return state.map(appointment => appointment.id === action.payload 
                    ? {...appointment, isConfirmed: !appointment.isConfirmed} : appointment
                    //in this line we will check if the appointment id is equal to the payload id, if yes we will change the isConfirmed value to the opposite of its current value.
                    )
            case "CLEAR":
                return []
            
        default: return state
    }
}

const handleAddAppointment = (name, service, time, date) => {
    if(!name || !service || !time || !date) return 
    dispatch({type: "CREATE", payload: {
        name:nameRef.current.value,
        service:serviceRef.current.value,
        time:timeRef.current.value,
        date:dateRef.current.value
    }})
    nameRef.current.value = ""
    serviceRef.current.value = ""
    timeRef.current.value = ""
    dateRef.current.value = ""
}

function Hospital() {
    const [appointments, dispatch] = useReducer((reducer, initState) => {
    const nameRef = useRef(null)
    const serviceRef = useRef(null) 
    const timeRef = useRef(null)
    const dateRef = useRef(null)
    }, initialState)
    
  return (
    <>
    <h2>Appointment Booking </h2>

     <div>
      <input ref={nameRef} placeholder="Name"/>
      <select ref={serviceRef}>
        <option value="Cardiology">Cardiology</option>
        <option value="Neurology">Neurology</option>
        <option value="Orthopedics">Orthopedics</option>
        <option value="Pediatrics">Pediatrics</option>
      </select>
    <input ref={timeRef} type="time" placeholder="Time"/>
    <input ref={dateRef} type ="date" placeholder="Date"/>
    <button>Book Appointment</button>
    </div>

    {appointments.map((appointment) => (
      <div style={{ display:"flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #0e0808", margin: "10px", padding: "10px" }}
         key={appointment.id}>
        <p>Name: {appointment.name}</p>
        <p>Service: {appointment.service}</p>
        <p>Time: {appointment.time.hours}:{appointment.time.minutes}</p>
        <p>Date: {appointment.date}</p>

        <button onClick={() => dispatch({type: "UPDATE", payload:appointment.id})}>
          {appointment.isConfirmed ? "Cancel" : "Confirm"}
        </button>

      </div>
    ))}
    
    {appointments.length > 0 && (<button onClick={() => dispatch({type: "CLEAR"})}>Clear</button>)} // when appointments.length is greater than 0 the clear button will appear.
    </>
  )
}

export default Hospital

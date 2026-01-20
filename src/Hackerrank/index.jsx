import { useEffect, useState } from "react"

const Hankerrank = () =>{
    const [username, setUsername] = useState()
    const [usernameErr, setusernameErr] = useState("Invalid name")
    

    const validateName = (value) => {
        if(value.length > 3){
            setusernameErr("")
        }
        else{
            setusernameErr("invalid Name")
        }
    }

    const handleNameChange = (e)=>{
        const value=e.target.value
        if(!/^[a-zA-Z]{3,30}$/.test(value)) return

        setUsername(value)
        validateName(value)
    }

    const [cardNo, setcardNo] = useState()
    const [cardNoErr, setCardNoErr] = useState("Invalid card number")
    const validateCardNumber = (value) => {
        if (value.length === 16) {
            setCardNoErr("");       // valid only at exactly 16 digits
        } else {
            setCardNoErr("The card no should be 16 digits");
        }
    };

    const handleCardNoChange = (e) =>{
        let value = e.target.value

        // Allow only digits
        if (!/^\d*$/.test(value)) return;

        // Stop input after 16 digits (THIS FIXES YOUR ISSUE)
        if (value.length > 16) return;

        setcardNo(value);
        validateCardNumber(value)
    }

    const [month, setMonth]=useState()
    const [monthErr,setMonthErr] = useState("Month should be 2 digit")
    const validateMonth=(value)=>{
        if (value.length === 2) {
            setMonthErr("");       // valid only at exactly 16 digits
        } 
        else{
            setMonthErr("Month should be 2 digit")
        }
    }
    const handleMonthChange = (e) =>{
        const value = e.target.value;
        if(!/^\d*$/.test(value)) return
        
        if(value.length>2) return
        
        setMonth(value)
        validateMonth(value)
    }

    const [year, setYear]=useState()
    const [yearErr, setYearErr]=useState("Year should be 2 digit")
    const validateYear=(value)=>{
        if(value.length === 2){
            setYearErr("")
        }
        else{
            setYearErr("Year should be 2 digit")
        }
    }
    const handleYearChange = (e)=>{
        const value = e.target.value;
        if(!/^\d*$/.test(value)) return
        if(value.length > 2) return
        setYear(value)
        validateYear(value)
    }

    const [cvv, setCvv]=useState();
    const [cvvErr, setCvvErr]= useState("Invalid Cvv")

    const validateCVV =(value) =>{
        if(value.length===3){
            setCvvErr("")
        }else{
            setCvvErr("Invalid CVV")
        }
    }
    const handleCvvChange = (e)=>{
        const value = e.target.value;
        if(!/^\d*$/.test(value)) return
        if(value.length > 3) return
        setCvv(value)
        validateCVV(value)
    }
const isValid = usernameErr === "" && cardNoErr==="" && monthErr==="" && yearErr==="" && cvvErr==="" 
    console.log(isValid)
    
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log({
        username,
        cardNo,
        month,
        year,
        cvv
        })
    }

    return(<>
        <form onSubmit={handleSubmit} style={{display: "flex"}} >
            <div style={{display:"flex", flexDirection: "column"}}>
            <input 
                type="text"
                name="username"
                value={username}
                onChange={handleNameChange}
                placeholder="Username"
                data-testId="nameInput"
                
                />
                <p data-testId="NameErrorMsg" style={{color:"red"}}> {usernameErr}</p>
            </div>
            <div style={{display:"flex", flexDirection: "column"}}>
            <input 
                type="text"
                name="cardNo"
                value={cardNo}
                onChange={handleCardNoChange}
                placeholder="Card Number"
                data-testId="cardNoInput"
                />
                <p data-testId="cardNoErrorMsg" style={{color:"red"}}>{cardNoErr}</p>
            </div>
            <div style={{display:"flex", flexDirection: "column"}}>
            <input 
                type="text"
                name="month"
                value={month}
                onChange={handleMonthChange}
                placeholder="Month"
                data-testId="monthInput"
                />
                <p data-testId="monthErrorMsg" style={{color:"red"}}> {monthErr}</p>
            </div>
            <div style={{display:"flex", flexDirection: "column"}}>
            <input 
                type="text"
                name="year"
                value={year}
                onChange={handleYearChange}
                placeholder="Year"
                data-testId="yearInput"

                />
                <p data-testId="yearErrorMsg" style={{color:"red"}}> {yearErr}</p>
            </div>
            <div style={{display:"flex", flexDirection: "column"}}>
            <input 
                type="text"
                name="cvv"
                value={cvv}
                onChange={handleCvvChange}
                placeholder="CVV"
                data-testId="cvvInput"
                />
                <p data-testId="cvvErrorMsg" style={{color:"red"}}>{cvvErr}</p>
            </div> 
            <input type="submit" style={{background:"red"}} disabled={!isValid} />
        </form>
    </>)
}

//Handling forms in React involves managing state effectively, binding input values, preventing default form behaviors, and implementing submission logic. 

export default Hankerrank
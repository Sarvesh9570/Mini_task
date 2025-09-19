import{ Link } from "react-router-dom";
import { useState } from "react";
const url = import.meta.env.VITE_API_URL;

function Signup() {

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [phone,setPhone] = useState("");
    const [age,setAge] = useState("");
    const [error,setError] = useState("");
    const [password,setPassword] = useState("");
    const [added,setAdded] = useState("");

    const handleSubmit = async (e) =>{
        e.preventDefault();

        if(phone.length != 10){
            setError("Enter a valid 10 digit number");
            setTimeout(()=>{
                setError("");
            },1500);
            return;
        }
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            setError("Enter a valid Email");
            setTimeout(()=>{
                setError("");
            },1500);
            return;
        }

        console.log(name,email,phone,age,password,error, added);
        const addUser = {name,email,phone,age,password};

        const response = await fetch(`${url}/signup`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(addUser)
        });
        
        const result = await response.json();
         console.log("result",result.status);
         console.log("response",response);

        if(!response.ok){
            setError(result.error);
            setTimeout(() => {
                setError("");
            },2000);
        }
        else{
            setName("");
            setEmail("");
            setPhone("");
            setAge("");
            setPassword("");
            setError("");
            setAdded("User added successfully please login");
            setTimeout(() => {
                setAdded("");
            },2000);
        }
        console.log("result",response);
    }

  return (
    <>
        <div className="bg-gray-300 min-h-screen flex items-start justify-center">
            <form onSubmit = {handleSubmit} className="mt-10 mb-10 max-w-xl bg-gray-200 mx-auto p-8 rounded shadow-md w-full">
                <h1 className = "text-center font-bold text-2xl">Signup</h1>
                {error && <div className="bg-red-200 text-red-800 p-2 my-2 text-center">{error}</div>}
                {added && <div className="bg-green-200 text-green-800 p-2 my-2 text-center">{added}</div>}
                <div className="mb-2">
                    <label className="block mb-2 font-semibold" htmlFor="name">Name:</label>
                    <input 
                        value = {name}
                        onChange = {(e) => setName(e.target.value)}
                        className = "border rounded-md p-2 w-full " type="text" id="name" name="name" required />
                </div>
                <div className="mb-2">
                    <label className="block my-2" htmlFor="email">Email:</label>
                    <input 
                        value = {email}
                        onChange = {(e) => setEmail(e.target.value)}
                        className = "border rounded-md p-2 w-full " type="email" id="email" name="email" required />
                </div>
                <div className="mb-2">
                    <label className="block my-2" htmlFor="phone">Phone Number:</label>
                    <input 
                        value = {phone}
                        onChange = {(e) => setPhone(e.target.value)}
                        className = "border rounded-md p-2 w-full " type="tel" id="phone" name="phone" required />
                </div>
                <div className="mb-2">
                    <label className="block my-2" htmlFor="age">Age:</label>
                    <input 
                        value = {age}
                        onChange = {(e) => setAge(e.target.value)}
                        className = "border rounded-md p-2 w-full " type="number" id="age" name="age" required />
                </div>
                <div className="mb-2">
                    <label className="block my-2" htmlFor="password">Password:</label>
                    <input
                        value = {password}
                        onChange = {(e) => setPassword(e.target.value)} 
                        className = "border rounded-md p-2 w-full " type="password" id="password" name="password" required />
                </div>
                <button className = "w-full p-3 text-xl mt-4 border rounded-xl block bg-blue-700 hover:bg-blue-600 cursor-pointer text-center text-white font-semibold" type="submit">Sign Up</button>
                <div className="mb-0">
                    <p className="text-center mt-4 p-3">Already have an account? <Link className = "text-blue-500 hover:text-blue-400" to="/login">Login</Link></p>
                </div>
            </form>

        </div>
    </>
  )
}


export default Signup;


import { Link } from "react-router-dom";
import { useState } from "react";
const url = import.meta.env.VITE_API_URL;
import { useNavigate } from "react-router-dom";


function Login(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState(""); 
    const [error,setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const loginUser = {email,password};
        const response = await fetch(`${url}/login`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(loginUser)
        });
        const result = await response.json();  //result = {token, role, status}
        if(!response.ok){
            setError(result.error);
            setTimeout(() => {
                setError("");
            },2000);
        }else{
            setEmail("");
            setPassword("");
            setError("");
            localStorage.setItem("token", result.token);
            localStorage.setItem("role", result.role);
            navigate('/dashboard');
        }

    }


    return (
        <>
        <div className="bg-gray-300 py-18 h-screen flex flex-col justify-center items-center">
            <form onSubmit={handleSubmit} className="max-w-xl bg-gray-200 p-8 rounded shadow-md w-full">
                <h1 className = "text-center font-bold text-2xl">Login</h1>
                {error && <div className="bg-red-200 text-red-800 p-2 my-2 text-center">{error}</div>}
                <div className="mb-4">
                    <label className="block my-2" htmlFor="email">Email:</label>
                    <input className = "border rounded-md p-2 w-full" value={email} onChange={(e)=>{setEmail(e.target.value)}} type="email" id="email" name="email" required autoComplete="email" />
                </div>
                <div className="mb-4">
                    <label className="block my-2" htmlFor="password">Password:</label>
                    <input className = "border rounded-md p-2 w-full " value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" id="password" name="password" required autoComplete="current-password"/>
                </div>
                <button className = "w-full p-3 text-2xl border rounded-xl mt-4 block bg-blue-600 hover:bg-blue-700 cursor-pointer text-center text-white font-bold" type="submit">Login</button>
                <div>
                    <p className="text-center mt-4">Create an account? <Link className = "text-blue-500 hover:text-blue-400" to="/">Sign Up</Link></p>
                </div>
            </form>

        </div>
    </>
    )
}
export default Login;
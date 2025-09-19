import {useState, useEffect} from "react"
import {useNavigate} from "react-router-dom";

const url = import.meta.env.VITE_API_URL;

function Dashboard() {

    const [data,setData] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    //i am doing this right.?
    



    const HandleLogout = ()=>{
        localStorage.removeItem("role");
        localStorage.removeItem("token");
        navigate("/login");
    }


    //q1 - every render fetch ho rha hai.

    useEffect(()=>{

        const getdata = async ()=>{
            
            const token = localStorage.getItem("token");
            if(!token){
                navigate("/login");
            }

            const response = await fetch(`${url}/dashboard`,{
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (!response.ok) {
                console.log("error in dashboard..")
                const errData = await response.json();
                setError(errData.message || "Something went wrong");
                setTimeout(()=>{
                    setError("");
                },2000);
                return;
            }

            const result = await response.json();
            console.log(result.data);

            setData(result.data);       

        }
        getdata();

    },[navigate]);

  return (
    <>
        <div className="bg-gray-200 full-w h-screen pt-14">
                {error && <div className="max-w-4xl mx-auto bg-red-300 text-red-800 mb-4 text-center">{error}</div>}
                <table className="max-w-2xl p-4 bg-gray-300 shadow mx-auto w-full">
                    <thead >
                        <tr>
                            <th className="border bg-gray-400 px-4 py-2">Name</th>
                            <th className="border bg-gray-400 px-4 py-2">Email</th>
                            <th className="border bg-gray-400 px-4 py-2">Phone No.</th>
                            <th className="border bg-gray-400 px-4 py-2">Age</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((user, index) =>
                            <tr key = {index}>
                                <td className="border text-center bg-gray-300 px-4 py-2">{user.name}</td>
                                <td className="border text-center bg-gray-300 px-4 py-2">{user.email}</td>
                                <td className="border text-center bg-gray-300 px-4 py-2">{user.phone}</td>
                                <td className="border text-center bg-gray-300 px-4 py-2">{user.age}</td>
                            </tr>
                        )}
                    </tbody>
                    

                </table>
                <button onClick={HandleLogout} className="mx-auto block mt-12 hover:bg-blue-500 bg-blue-400 p-3 cursor-pointer border rounded-md">Logout</button>
        </div>
        
    </>
  )
}

export default Dashboard;


import axios from  "axios"
import {  useState,useContext } from "react";
import { userContext  }  from "../../context/globalContext";


function AddNew() 
{
 const {header} = useContext(userContext);
console.log(header);




 const  [data,setFormData] = useState({});
 const [msg , setMsg ] = useState("") ;

 let[file, setFile] = useState(null);


  function inpHandler(e)
  {
    // console.log(e);
    //  console.log(e.target);
    //   console.log(e.target.name);
    //    console.log(e.target.value);
    
    setFormData({...data,[e.target.name]: e.target.value })
    console.log(formData);
    
  }

function fileHandler(event){
    setFile(event.target.files[0]); //store file
}
   
async function formHandler(event){
   event.preventDefault()

 const formData = new FormData();
 formData.append("task", data.task);
  formData.append("new",  data.new);
   formData.append("date",  data.date);
    formData.append("report", file);

   try {
      console.log(formData);
      

   const res = await axios.post("http://localhost:8000/user/addNew",formData,header)
   console.log(res);
   setMsg(res.data.msg)
   event.target.reset()
   } catch(err){
         console.log(err);
   }
   
 }


return(
    <>

        <h1>Add New Task</h1>
            
            <div align='center'>
            <form method="post" onSubmit={formHandler}>
                <table className="table table-bordered w-50 table-dark text-center">
                    <tbody>
                        <tr>
                            <td>Task Name</td> <td><input type="text" name="task" onInput={inpHandler}/></td>
                                
                            
                        </tr>
                         <tr>
                            <td>New Task</td> <td><input type="text" name="new" onInput={inpHandler}/></td>
                                
                            
                        </tr>
                        <tr>
                            <td>End Date</td> <td><input type="Date" name="date" onInput={inpHandler}/></td>
                                
                            
                        </tr>
                         <tr>
                            <td>Task Report</td> <td><input type="file" name="report" onChange={fileHandler}/></td>
                                
                            
                        </tr>
                             



                         <tr>
                            <td colSpan='2'><input type="submit" name="subBtn"/></td>
                                
                            
                        </tr>
                    </tbody>
                </table>
            </form>


            {msg && (
                <p className="alert alert-success w-50 mx-auto">
                    {msg}
                </p>
            )}

            </div>
    </>


)

}
export default AddNew
import {useState} from "react";
import axios from "axios";

export default function UploadScan(){
const[file,setFile]=useState(null);
const[result,setResult]=useState("");

const upload=async()=>{
const form=new FormData();
form.append("file",file);
const res=await axios.post("http://localhost:5000/predict",form);
setResult(res.data.result);
}

return(
<div style={{textAlign:"center"}}>
<input type="file" onChange={e=>setFile(e.target.files[0])}/>
<button onClick={upload}>Upload</button>
<p>{result}</p>
</div>
)}

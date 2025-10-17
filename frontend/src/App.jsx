import { useState,useEffect } from "react"
import "prismjs/themes/prism-tomorrow.css"
import Prism from "prismjs";
import "prismjs/components/prism-javascript"; 
import Editor from "react-simple-code-editor"
import axios from "axios"
import Markdown from "react-markdown"
import NProgress from "nprogress";
import "nprogress/nprogress.css";

import './App.css'


function App() {
  const[count,setCount]=useState(0);
  const[code,setCode]=useState(`function sum(){
           return 1+1;
        }`)

  const[review,setReview]=useState(``);
  
  useEffect(()=>{
    Prism.highlightAll();

  },[])

  async function reviewCode(){
    NProgress.start();

    const response=await axios.post('http://localhost:3000/ai/get-review',{code})
    setReview(response.data);
    NProgress.done();

  }

  return (
   <>
   <main>
    <div className='left'>
      <div className="code">
        <Editor
        value={code}
        onValueChange={code=>setCode(code)}
        highlight={code=>Prism.highlight(code,Prism.languages.javascript,"javascript")}
        padding={10}
        style={{
          fontFamily:'"Fira code,"Fikra Mono,monospace',
          fontSize:18,
          border:"1px solid #ddd",
          borderRadius:"5px",
          height:"100%",
          color: "#fff", 
          width:"100%"
        }}
        />
       
      </div>
      <div onClick={reviewCode} className="review">Review</div>

    </div>
    <div className="right">
    <Markdown >{review}</Markdown>
   

    </div>
   </main>
   
   </>
  )
}

export default App

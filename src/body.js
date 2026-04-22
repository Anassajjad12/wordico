import React, {useState} from "react"
import './body.css';


export default function UpperTextFunction() {

    // converting to upperclass logic


    const convertToUpper  = () =>{

        const uText = text.toUpperCase();
        setText(uText);
        
    }

    

    const convertToLower  = () =>{

        const LText = text.toLowerCase();
        setText(LText);
        
    }

    const convertToClear  = () =>{

        const NText = " ";
        setText(NText);
        
    }

    const copyText = () => {
  navigator.clipboard.writeText(text);
};

         


        const onChangeFunc  = (e) =>{

       setText(e.target.value);
        
    }

   const handleCapitalize = () => {
    if (!text) return;

    const capitalized = text
      .split(" ") // break sentence into words
      .map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" "); // join back into sentence

    setText(capitalized);
  };

    

    const [text, setText] = useState("Start typing here...")
    return(
        <>
        <div className="container">
            <h1>Enter the text to analyze</h1>
            <textarea className = "Text_Area" value = {text} onChange = {onChangeFunc}rows="10" cols="60"></textarea>
            <br></br>
            <button onClick = {convertToUpper}>Convert To Uppercase</button>
            <button onClick = {convertToLower}>Convert To Lowercase</button>
            <button onClick = {convertToClear}>Clear</button>
            <button onClick={copyText}>Copy Text</button> 
            <button onClick={handleCapitalize}>Capitalize First Letter</button>            
        </div>

            <div className="summary">
                <h1>Your Text Summary</h1>
                <p>Characters: {text.length}</p>     <p>Words: {text.split(" ").length}</p>
                <p>Reading Time: {0.008 * text.split(" ").length}</p>
                <h1>Summary</h1>
                <p>{text}</p>
                
            </div>
        </>

    )


};

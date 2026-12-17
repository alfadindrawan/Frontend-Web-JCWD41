interface ButtonProps{
   text: string;  
   backgroundColor: string; 
}

export default function Button(props: ButtonProps) {
  return (
    <>
    <button style={{backgroundColor: `${props?.backgroundColor}`}}>{props?.text}</button>;
    {/* <button style={{backgroundColor: `${props?.backgroundColor}`}}>{props?.text}</button>; */}
    
    </>

  )
  
}

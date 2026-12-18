import './button.css'

interface ButtonProps{
   backgroundColor: string; 
   width?: string; 
   fontSize: string; 
   text: string;
   flex?: string;
   item_center?: string
}

export default function Button(props: ButtonProps) {
  return <button className={`${props?.fontSize} ${props?.backgroundColor} ${props.flex} flex justify-center items-center`} >{props.text}</button>;
}
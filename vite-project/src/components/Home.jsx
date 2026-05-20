// function Home(){
//     return <h1>This is our home page</h1>;
// }
// export default Home

// import { useEffect } from "react";
// function Home(){
//     useEffect(()=>{
//         console.log("Hello")
//     },[])
//     return <h1>UseEffect</h1>
// }        
// export default Home 

// import { useMemo,useState } from "react";

// function Home(){
//     const[count,setCount]=useState(0);

//     const calculation=(num)=>{
//         console.log("Calculating the values")
//         return num*2
//     };
//     const result = useMemo(()=>{
//         return calculation(count)
//     },[count])

// return(
//     <div>
//         <h1>{result}</h1>
//         <button onClick={()=>{setCount(count +1)}}>click Here</button>
//     </div>
// )
// }
// export default Home


// import { useCallback,useState } from "react";
// function User(){
//     const [count,setCount]=useState(0);

//     const handle=useCallback(()=>{
//         console.log("Button clicked")
//     },[])
//     return(
//         <div>
//             <h1>{count}</h1>
//             <button onClick={handle}>Click Here</button>
//             <button onClick={()=>{setCount(count+1)}}>increase</button>
//         </div>
//     )
// }
// export default User


// function User(){
//     const students=["Ali","Hassan","ABC"]
//     return(
//         <div>
//             {
//             students.map((name,index)=><p key={index}>{name}</p>)
//             } 
//         </div>
//     )
// }
// export default User

// function button(){
// const handleClick=()=>{
//     const name=prompt("Enter Your Name");
//     console.log(name)
// };
// return(
//     <div>
//         <button onClick={handleClick}>Click Here</button>
//     </div>
// )
// }
// export default button

// import { useState } from "react";

// function button(){
//     const[name,setName]=useState("");

//     const handleClick=()=>{
//         const userName=prompt("Enter Your Name")
//         setName(userName)
//     };
//     return(
//         <div>
//             <button onClick={handleClick}>Click Here</button>
//             <h2>{name}</h2>
//         </div>
//     )
// }
// export default button


// function User(){
//     const students=["Ali","Hamza","Abeer"]

//         const contian=students.filter((student)=>student.toUppercase().includes("H"))
// }
// return(
//     <div>
//     <h2>includes</h2>
//     {contian.map((student,index)=>(<p key={index}>{student}</p>))}

//     </div>
// )
// export default User
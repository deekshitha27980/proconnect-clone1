import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

/* ---------------- SERVICES ---------------- */

const defaultServices = [
{ name:"Web Development", emoji:"💻", price:500 },
{ name:"Graphic Design", emoji:"🎨", price:200 },
{ name:"Digital Marketing", emoji:"📢", price:300 },
{ name:"Photography", emoji:"📸", price:250 },
{ name:"Content Writing", emoji:"✍️", price:150 },
{ name:"SEO", emoji:"🔍", price:220 },
{ name:"Video Editing", emoji:"🎬", price:280 },
{ name:"App Development", emoji:"📱", price:600 },
{ name:"UI/UX Design", emoji:"🖌️", price:350 },
{ name:"Music Production", emoji:"🎵", price:400 }
];

/* ---------------- STYLES ---------------- */

const container = {
maxWidth:"1200px",
margin:"auto",
padding:"40px"
};

const grid = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
gap:"25px"
};

const card = {
background:"white",
borderRadius:"14px",
padding:"25px",
boxShadow:"0 8px 25px rgba(0,0,0,0.08)",
textAlign:"center"
};

/* ---------------- NAVBAR ---------------- */

const Navbar = () => (
<div style={{
background:"white",
padding:"15px 40px",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
boxShadow:"0 3px 12px rgba(0,0,0,0.05)"
}}>
<h2 style={{color:"#4F46E5"}}>ProConnect</h2>

<div style={{display:"flex",gap:"20px"}}>
<Link to="/">Home</Link>
<Link to="/services">Services</Link>
<Link to="/dashboard">Dashboard</Link>
<Link to="/admin">Admin</Link>
<Link to="/login">Login</Link>
<Link to="/signup">Signup</Link>
</div>
</div>
);

/* ---------------- HOME ---------------- */

const Home = () => (
<div>

<div style={{
background:"linear-gradient(135deg,#4F46E5,#9333EA)",
color:"white",
padding:"140px 20px",
textAlign:"center"
}}>

<h1 style={{fontSize:"52px"}}>Hire Top Professionals Instantly</h1>

<p style={{fontSize:"20px"}}>
A modern platform to book services and manage projects
</p>

<Link to="/services">
<button style={{
marginTop:"30px",
padding:"16px 34px",
border:"none",
borderRadius:"8px",
fontSize:"18px",
cursor:"pointer",
background:"white",
color:"#4F46E5",
fontWeight:"bold"
}}>
Explore Services
</button>
</Link>

</div>

</div>
);

/* ---------------- SERVICES ---------------- */

const Services = ({ services, hire }) => (
<div style={container}>
<h2>All Services</h2>

<div style={grid}>

{services.map((s,i)=>(
<div key={i} style={card}>

<div style={{fontSize:"40px"}}>{s.emoji}</div>

<h3>{s.name}</h3>

<p>₹{s.price}</p>

<button
onClick={()=>hire(s)}
style={{
padding:"10px 22px",
border:"none",
borderRadius:"8px",
background:"#4F46E5",
color:"white",
cursor:"pointer"
}}
>
Hire
</button>

</div>
))}

</div>
</div>
);

/* ---------------- STAR RATING ---------------- */

const StarRating = ({rating,setRating}) => (
<div style={{fontSize:"26px"}}>

{[1,2,3,4,5].map(star=>(
<span
key={star}
onClick={()=>setRating(star)}
style={{
cursor:"pointer",
color: star <= rating ? "gold" : "#ccc"
}}
>
★
</span>
))}

</div>
);

/* ---------------- DASHBOARD ---------------- */

const Dashboard = ({ bookings, rateService }) => {

const total = bookings.reduce((sum,b)=>sum + b.price,0);

return(

<div style={container}>

<h2>User Dashboard</h2>

<div style={{display:"flex",gap:"20px"}}>

<div style={card}>
<h3>{bookings.length}</h3>
<p>Services Booked</p>
</div>

<div style={card}>
<h3>₹{total}</h3>
<p>Total Spent</p>
</div>

</div>

<h3 style={{marginTop:"30px"}}>Your Bookings</h3>

{bookings.map((b,i)=>(

<div key={i} style={{
marginTop:"15px",
padding:"18px",
background:"white",
borderRadius:"12px",
boxShadow:"0 4px 12px rgba(0,0,0,0.06)"
}}>

<b>{b.name}</b> — ₹{b.price}

<div style={{marginTop:"10px"}}>

{b.rating ?

<div>⭐ Your Rating: {b.rating}</div>

:

<StarRating
rating={b.rating || 0}
setRating={(r)=>rateService(i,r)}
/>

}

</div>

</div>

))}

</div>

);

};

/* ---------------- ADMIN ---------------- */

const Admin = ({ services, addService, deleteService }) => {

const [name,setName] = useState("");
const [price,setPrice] = useState("");

return(

<div style={container}>

<h2>Admin Panel</h2>

{/* ADD SERVICE */}

<div style={{
marginTop:"20px",
marginBottom:"30px",
padding:"25px",
background:"white",
borderRadius:"12px",
boxShadow:"0 4px 12px rgba(0,0,0,0.06)"
}}>

<h3>Add Service</h3>

<input
placeholder="Service Name"
onChange={e=>setName(e.target.value)}
/>

<input
placeholder="Price"
onChange={e=>setPrice(e.target.value)}
style={{marginLeft:"10px"}}
/>

<button
onClick={()=>{
if(!name || !price) return;

addService({
name,
price:Number(price),
emoji:"🛠️"
});

setName("");
setPrice("");

}}
style={{marginLeft:"10px"}}
>
Add
</button>

</div>

{/* MANAGE SERVICES TABLE */}

<h3>Manage Services</h3>

<div style={{
background:"white",
borderRadius:"12px",
boxShadow:"0 4px 14px rgba(0,0,0,0.08)",
overflow:"hidden"
}}>

<table style={{width:"100%",borderCollapse:"collapse"}}>

<thead style={{background:"#f5f7fb"}}>
<tr>
<th style={{padding:"14px",textAlign:"left"}}>Service</th>
<th style={{padding:"14px",textAlign:"left"}}>Price</th>
<th style={{padding:"14px",textAlign:"left"}}>Action</th>
</tr>
</thead>

<tbody>

{services.map((s,i)=>(
<tr key={i} style={{borderTop:"1px solid #eee"}}>

<td style={{padding:"14px"}}>{s.name}</td>

<td style={{padding:"14px"}}>₹{s.price}</td>

<td style={{padding:"14px"}}>

<button
onClick={()=>deleteService(i)}
style={{
background:"#ef4444",
color:"white",
border:"none",
padding:"6px 14px",
borderRadius:"6px",
cursor:"pointer"
}}
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

);

};

/* ---------------- LOGIN ---------------- */

const Login = () => {

const navigate = useNavigate();

const login = (e)=>{
e.preventDefault();
alert("Login Successful");
navigate("/");
};

return(

<div style={{...container,textAlign:"center"}}>

<h2>Login</h2>

<form onSubmit={login}>

<input placeholder="Username" required/><br/><br/>

<input type="password" placeholder="Password" required/><br/><br/>

<button>Login</button>

</form>

</div>

);

};

/* ---------------- SIGNUP ---------------- */

const Signup = () => {

const navigate = useNavigate();

const signup = (e)=>{
e.preventDefault();
alert("Account Created!");
navigate("/login");
};

return(

<div style={{...container,textAlign:"center"}}>

<h2>Create Account</h2>

<form onSubmit={signup}>

<input placeholder="Username" required/><br/><br/>

<input placeholder="Email" required/><br/><br/>

<input type="password" placeholder="Password" required/><br/><br/>

<button>Signup</button>

</form>

</div>

);

};

/* ---------------- MAIN APP ---------------- */

export default function App(){

const [services,setServices] = useState(defaultServices);
const [bookings,setBookings] = useState([]);

const hire = (service)=>{

setBookings([...bookings,{...service,rating:null}]);
alert("Service booked!");

};

const rateService = (index,rating)=>{

const updated = [...bookings];
updated[index].rating = rating;
setBookings(updated);

};

const addService = (service)=>{
setServices([...services,service]);
};

const deleteService = (index)=>{
const updated = [...services];
updated.splice(index,1);
setServices(updated);
};

return(

<Router>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>} />

<Route path="/services" element={<Services services={services} hire={hire}/>}/>

<Route path="/dashboard" element={<Dashboard bookings={bookings} rateService={rateService}/>}/>

<Route path="/admin" element={<Admin services={services} addService={addService} deleteService={deleteService}/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/signup" element={<Signup/>}/>

</Routes>

</Router>

);

}
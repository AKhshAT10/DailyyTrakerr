import {useState} from 'react'
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const [clicked,setClicked] = useState(false);
  const navigate = useNavigate();

    const handleClick = () => {
        setClicked(true);
        setTimeout(()=>{
            navigate('/home');
        },300);
    };

    return (
        <div style={{
            margin: 0,
            backgroundImage: "url('/nature.webp')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            height: "100vh",
            width: "100vw",
            display : "flex",
            flexDirection : "column",
            alignItems : "center",
            justifyContent : "center",
            textAlign : "center",
            color : "black", 
            position: "relative",
        }}>

            <div style={{position: "absolute",top:"20px",left:"20px"}}>
                <span style={{fontSize: "2rem"}}>⚔️</span>
            </div>

            <h1 style={{fontSize: "2.5rem",fontWeight: "bold"}}>Welcome To The Daily Planner</h1>

            <p style={{fontSize: "1.2rem",marginBottom: "20px",fontFamily:"sans-serif",fontWeight:"bold",font:"icon"}}>Get Consistent The Right Way</p>

            <button
                onClick={handleClick}
                style={{
                    fontWeight:"bold",
                    backgroundColor: clicked ? "white" : "rgba(255,255,255,0.3)",
                    color : clicked ? "black" : "black",
                    border : "none",
                    padding : "10px 20px",
                    fontSize : "1rem",
                    borderRadius : "20px",
                    cursor : "pointer",
                    transition : "background-color 0.3s ease",
                }}
            >
            Get Started</button>

        </div>
    );
}

export default LandingPage;


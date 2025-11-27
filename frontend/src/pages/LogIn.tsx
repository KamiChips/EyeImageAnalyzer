import HalfLayout from "../layouts/HalfLayout";
import fondoDeOjo from "../assets/fondoDeOjo.jpg";
import DeepOptics from "../assets/DeepOptics.png";
import medicinaComputacional from "../assets/medicinaComputacional.png";
import LoginForm from "../components/LoginForm";

export default function LogIn(){
    return(
        <HalfLayout 
        backgroundImage={fondoDeOjo}
        logo1={DeepOptics}
        logo2={medicinaComputacional}
        >
            <LoginForm />
        </HalfLayout>
    )
}
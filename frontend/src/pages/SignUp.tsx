import HalfLayout from "../layouts/HalfLayout";
import fondoDeOjo from "../assets/fondoDeOjo.jpg";
import DeepOptics from "../assets/DeepOptics.png";
import medicinaComputacional from "../assets/medicinaComputacional.png";
import SignUpForm from "../components/SignUpForm";


export default function SignUp(){
    return(
        <HalfLayout
        backgroundImage={fondoDeOjo}
        logo1={DeepOptics}
        logo2={medicinaComputacional}
        >
            <SignUpForm />
        </HalfLayout>
    )
}
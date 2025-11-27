
interface HalfLayoutProps {
    children: React.ReactNode;
    logo1: string;
    logo2: string;
    backgroundImage: string;
}

const HalfLayout = ({children, backgroundImage, logo1, logo2} : HalfLayoutProps) => {

    return(
        <div className='w-screen h-screen flex'>
            <div
            style={{backgroundImage: `url(${backgroundImage})`}}
            className='w-1/2 h-full  bg-cover bg-no-repeat relative flex items-center justify-center'
            >
                <div className='absolute inset-0 bg-white/50 backdrop-blur-sm'></div>
                <div className='relative z-10 flex items-center gap-4'>
                    <img src={logo1} alt="DeepOptics" className='w-40 h-auto object-contain' />
                    <span className="text-white font-semibold text-xl tracking-wide">by</span>
                    <img src={logo2} alt="Medicina Computacional" className='w-40 h-auto object-contain'/>
                </div>
            </div>
            <div className='w-1/2 h-full flex items-center justify-center bg-white'>
                {children}
            </div>
        </div>
    );
};

export default HalfLayout;
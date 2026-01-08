import {Footer, NavBAr} from './Home'


export function Contact() {
    return (
        <>
            <NavBAr />
            <User />
            <Footer />
        </>
    )
}

export function User() {
    
    return (
        <>
            <div className="mb-30 flex flex-col justify-center items-center w-full ">

                <div className="w-full flex justify-center items-center h-[180px] bg-gray-300">

                    <h1 className=" text-[52px]   justify-center items-center font-['Merriweather',serif] font-semibold">Get In Touch</h1>

                </div>

                <div className=" relative flex justify-center items-center mt-25  w-[1200px] mb-50">

                    <div className="flex justify-center">
                        <img className="absolute -top-37 z-10 w-[150px] " src="basil-leaf.png" alt="leaf" />
                    </div>

                    <div className="flex justify-center items-center gap-5 absolute -top-30 bg-white w-[1200px] p-20  shadow-lg  rounded-md ">

                        <div className="flex flex-col justify-center items-center border-2 border-[lightgray] p-9 w-[334px]">

                            <img className="w-[25px]" src="icons8-phone-48.png" alt="contact" />
                            <p>+123 456 7890</p>
                            <p>+123 456 7890</p>

                        </div>

                        <div className="flex flex-col justify-center items-center  p-9 w-[334px] border-2 border-[lightgray]">

                            <img className="w-[25px]" src="icons8-mail-48.png" alt="mail" />
                            <p>info@example.com</p>
                            <p>support@example.com</p>

                        </div>

                        <div className="flex flex-col justify-center items-center border-2 border-[lightgray] p-9 w-[334px]">

                            <img className="w-[25px]" src="icons8-location-24.png" alt="location" />
                            <p>1569 Ave, New York,</p>
                            <p>NY 10028, USA</p>

                        </div>

                    </div>

                </div>

                <div className=" w-full flex flex-col items-center gap-4 mt-20" >

                    <h1 className="text-[34px]" >Happy to Help You!</h1>
                    <div className=""> <img src="logo-leaf-new.png" alt="" /></div>

                </div>


            </div>

        </>
    )
}
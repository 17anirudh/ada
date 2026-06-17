import Img from "@/components/img";

export default function AirFrame() {
    return (
        <main className="w-full flex flex-col justify-center items-center gap-5 p-10">
            <section id="info" className="w-full flex flex-col justify-center items-center gap-5 p-10">
                
                <div className="flex flex-wrap gap-10">
                    <ul className="max-w-88 p-10 rounded-4xl h-fit bg-primary">
                        <li className="list-none font-bold"><h3>Major Design Features</h3></li>
                        <li>Cost-effectiveness and weight saving achieved by use of advanced composites which consitute 43% by weight of the airframe</li>
                        <li>Optimised Structural Design taking into account strength, buckling and Aero-Servo Elastic requirements for carriage of heavy external stores</li>
                        <li>Concurrent Design Practice leading to Digital Mock-Up</li>
                    </ul>
                    <ul className="flex flex-col gap-8">
                        <li className="flex flex-col list-none">
                            <Img src="https://www.ada.gov.in/images/af_files/image009.gif" alt="static test rig" look="full" />   
                            <h3 className="text-center">Mainframe Static Test Rig</h3>
                        </li>
                        <li className="flex flex-col list-none">
                            <Img src="https://www.ada.gov.in/images/af_files/image006.jpg" alt="static test rig" look="full" /> 
                            <h3 className="text-center">Scanning of Composite Wing skin using Ultrasonic C Scan</h3>  
                        </li>
                        <li className="flex flex-col list-none"></li>
                    </ul>
                </div>
            </section>
            <footer className="w-full grid place-items-center">
                <Img src="https://www.ada.gov.in/images/af_files/image018.gif" alt="static test rig" look="full" /> 
            </footer>
        </main>
    )
}
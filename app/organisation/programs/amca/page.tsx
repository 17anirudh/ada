import Img from "@/components/img";

export default function AMCA() {
    return (
        <main className="flex flex-col gap-4 w-full items-center justify-center">
            <Img 
                src="https://www.ada.gov.in/images/amca_files/image012.gif"
                alt="AMCA"
                look="full"
                className="w-full h-screen"
            />
            <section id="brief-1" className="w-full flex flex-wrap gap-5">
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Performance</li>
                    <li>Point</li>
                    <li>Mission</li>
                    <li>Maneuver</li>
                </ul>
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Sensors</li>
                    <li>AESA Radar</li>
                    <li>Infra Red Search & Track</li>
                </ul>
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Reliability & Maintainability</li>
                    <li>High Availability & Low Maintenance</li>
                </ul>
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Weapons</li>
                    <li>Air to Air</li>
                    <ul className="border p-2">
                        <li>Close Combact Missile</li>
                        <li>Beyond Visual Range Missile</li>
                    </ul>
                    <li>Air to Ground</li>
                    <ul className="border p-2">
                        <li>Joint Direct Attack Munitions</li>
                        <li>Precision Guided Munitions</li>
                    </ul>
                </ul>
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Survivability</li>
                    <li>Stealth</li>
                    <li>Electronic Warfare</li>
                </ul>
            </section>
            <section id="brief-2" className="w-3/4 flex flex-wrap gap-10 justify-center items-center p-10">
                <ul className="border p-2">
                    <li className="list-none bg-primary border-b">Features:</li>
                    <li>Shapping for Low-Observability</li>
                    <li>Internal Weapons</li>
                    <li>Signature Control</li>
                    <li>Materials/Paints</li>
                    <li>Future Missiles</li>
                    <li>Stand-Off Weapons</li>
                    <li>Precision Weapons</li>
                    <li>Vehicle Management</li>
                    <li>Integrated Modular Avionics</li>
                    <li>Situatational Awareness</li>
                    <li>Data Fusion</li>
                    <li>Decision Aids</li>
                    <li>Advanced Sensors</li>
                    <li>Net Centric Warfare</li>
                    <li>Appropriate EW</li>
                </ul>
            </section>
            <footer className="w-full flex flex-wrap gap-10 justify-center items-center p-10">
                <Img 
                    src="https://www.ada.gov.in/images/amca_files/image024.gif"
                    alt="ADA"
                    look="full"
                    className="w-full h-auto"
                />
            </footer>
        </main>
    )
}
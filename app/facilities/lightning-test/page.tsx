import Img from "@/components/img";

export default function LightningTestPage() {
    return (
        <main className="flex flex-col gap-4 w-full items-center justify-center">
            <div className="flex flex-wrap gap-6 p-4 w-full justify-center items-center">
                <Img 
                    src="https://www.ada.gov.in/images/Lightening%20test%20facility_files/image2981.gif"
                    alt="Lightning Test Facility"
                    look="full"
                    className="w-full h-screen"
                />
                <Img 
                    src="https://www.ada.gov.in/images/Lightening%20test%20facility_files/image3031.gif"
                    alt="Lightning Test Facility - 2"
                    look="full"
                    className="w-full h-screen"
                />
                <Img 
                    src="https://www.ada.gov.in/images/Lightening%20test%20facility_files/image3001.gif"
                    alt="Lightning Test Facility - 3"
                    look="full"
                    className="w-full h-screen"
                />
            </div>
            <ul className="p-7 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw] text-wrap wrap-break-word bg-primary rounded-lg flex flex-col gap-7">
                <li className="list-none">
                    With the increasing use of modern sensitive electronics and also of non-metallic composites, modern aircraft are highly vulnerable to lightning. The effects of lightning on aircraft are broadly classified into Direct effects and Indirect effects. The Direct effects are the physical damages caused at the lightning attachment and hang-on locations. These include local burn-throughs, tufting of non-metallic composites, splintering/shattering, fuel ignition, puncture of electrical insulation, etc. The Indirect Effects are those caused by the electric and/or magnetic fields of lightning. They include temporary upset/malfunction and/or permanent damage to the various electronic/electric circuitry. An aircraft especially the military aircraft, should be lightning-proof for both strategic as well as economic reasons. A Lightning Test Facility helps in achieving the lightning-worthiness of aircraft through well designed experiments.
                </li>

                <li className="list-none">
                    <strong>Test Facilities:</strong>
                    <p>To assess the effects of lightning strokes to aircraft, the procedure involves:</p>
                    <ul>
                        <li>Tests to identify zones on the aircraft which preferentially attract lightning</li>
                        <li>Tests simulating a direct lightning stroke and help assess the direct effects</li>
                        <li>Tests to simulate indirect effects and enable estimation of induced voltages</li>
                    </ul>
                    <p>The lightning Test Facility is equipped for conducting all the high voltage and high current test as per MIL specification of modified versions.</p>
                </li>

                <li className="list-none">
                    <strong className="underline">Impulse Voltage Generator for identification of lightning attachment zones:</strong>
                    <p>The impulse voltage generator has nominal ratings of 4000 kV and 126 kJ. It can generate the standard 1.2/50 µs wave shape and other wave shapes as well. This is used for identifying zones most vulnerable from the point of lightning-attachment. This test is conducted on scaled-down models.</p>
                </li>

                <li className="list-none">
                    <strong>Equipment for assessing "Direct Effects" High Current generators for current waveforms A, B, C and D:</strong>
                    <ul>
                        <li>The A Generator can deliver current pulses of 200 kA, duration less than 500 µs and action integral of 2 * 106 A2 through an inductive load of up to 5 µH.</li>
                        <li>The B generator can deliver near-rectangular current pulses of magnitude more than 2kA (max voltage 5 kV), duration 5000 µs, the charge transferred being 10 C.</li>
                        <li>The C generator can deliver rectangular current pulses of 200A to 400A (max voltage 1000V) and adjustable duration up to one second, so that charge transfer is 200 C.</li>
                        <li>The D generator can deliver current pulses of 100 kA, duration less than 500 µs and action integral 0.25 * 106 A2 through an inductive load of 6 µH.</li>
                    </ul>
                    <p>The above current pulses can be applied in the desired sequence and combination using an output switch which in turn comprises of a set of adjustable spark gaps.</p>
                    <p>The facility is suitable to test a full aircraft as well as to test small samples. A double walled dark chamber measuring 8ft * 8ft *8ft permits photography of any sparks during tests on small samples.</p>
                </li>

                <li className="list-none">
                    <strong>Equipment for assessing Indirect Effects - Generator for current waveform E:</strong>
                    <p>This generator works on the Marx principle, and has four stages, rated 100kV/stage. Each stage has a capacitance of 4 * 0.36 µF. It can deliver a current of 50kA with a rate of rise of current of about 35 kA/µs through an inductance of up to about 6 µH i.e., a full aircraft. Here also, the current is returned through a cage to achieve low inductance.</p>
                </li>

                <li className="list-none">
                    <strong>Fuel Ignition test:</strong>
                    <p>A special flame proof for conducting fuel ignition test is also available.</p>
                </li>

                <li className="list-none">
                    <strong>Diagnostics:</strong>
                    <p>The following instrumentation is available at present:</p>
                    <ul>
                        <li>Digital Impulsive Analysis System (DIAS) model 730, made by M/s. Haefely Test System of Switzerland.</li>
                        <li>Nicolet 490-E Digital C R O system with mass storage option.</li>
                        <li>Tekhind model 2430A Digital Storage Oscilloscopes</li>
                        <li>Nikon F3HP cameras.</li>
                    </ul>
                </li>
            </ul>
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
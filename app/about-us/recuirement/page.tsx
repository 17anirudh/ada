export default function RecuirementPage() {
    return (
        <main className="flex flex-col gap-4 w-full items-center justify-center">
            <h1>Recuirement</h1>
            <table>
                <thead>
                    <tr>
                        <th>Position</th>
                        <th>Advertisment</th>
                        <th>Appendix</th>
                        <th>Format</th>
                        <th>Terms & Conditions</th>
                        <th>Performa Application/Self Declaration Form</th>
                        <th>Updates</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Consultant - CR 07</td>
                        <td colSpan={2}>
                            <a href="https://www.ada.gov.in/currentdocs/CR07_2026/ADVT_CR07.pdf" target="_blank">Here</a>
                        </td>
                        <td colSpan={2}>
                            <a href="https://www.ada.gov.in/currentdocs/CR07_2026/Appendix_B_T_C_CR07.pdf" target="_blank">Here</a>
                        </td>
                        <td>
                            <a href="https://www.ada.gov.in/currentdocs/CR07_2026/Appendix_A_APPL_FORMAT_CR07.pdf" target="_blank">Here</a>
                        </td>
                        <td>
                            NA
                        </td>
                    </tr>
                    <tr>
                        <td>ADV - 136</td>
                        <td colSpan={2}>
                            <a href="https://www.ada.gov.in/currentdocs/ADV136/ADV-136.pdf" target="_blank">Here</a>
                        </td>
                        <td colSpan={2}>
                            <a href="https://www.ada.gov.in/currentdocs/ADV136_2025/Appendix_B_T_C_ADV136.pdf" target="_blank">Here</a>
                        </td>
                        <td>
                            <a href="https://www.ada.gov.in/currentdocs/ADV136_2025/Appendix_A_APPL_FORMAT_ADV136.pdf" target="_blank">Here</a>
                        </td>
                        <td>
                            <a href="ada.gov.in/adv_136/" target="_blank">Apply</a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </main>
    )
}
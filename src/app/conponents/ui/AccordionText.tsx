import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccordionText() {
  return (
    <section className="py-16 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>

      <Accordion type="single" collapsible>
        {/* Q1 */}
        <AccordionItem value="q1">
          <AccordionTrigger>
            How do I set up a new company in the ERP system?
          </AccordionTrigger>
          <AccordionContent>
            You can add a new company by navigating to the Admin Panel → 
            Companies → Add New. Fill in the required details such as company name, 
            tax info, and contact details. Once saved, the company will be ready to use.
          </AccordionContent>
        </AccordionItem>

        {/* Q2 */}
        <AccordionItem value="q2">
          <AccordionTrigger>
            Can I manage inventory across multiple locations?
          </AccordionTrigger>
          <AccordionContent>
            Yes! The ERP system supports multi-location inventory management. 
            You can track stock levels, transfers, and movements for each warehouse 
            or store, ensuring real-time visibility across all locations.
          </AccordionContent>
        </AccordionItem>

        {/* Q3 */}
        <AccordionItem value="q3">
          <AccordionTrigger>
            How do I generate financial reports?
          </AccordionTrigger>
          <AccordionContent>
            Financial reports can be generated from the Reports module. 
            Select the report type (e.g., Profit & Loss, Balance Sheet), 
            choose the date range, and the ERP system will provide detailed insights 
            instantly. Reports can be exported to PDF or Excel.
          </AccordionContent>
        </AccordionItem>

        {/* Q4 */}
        <AccordionItem value="q4">
          <AccordionTrigger>
            Can I control user access and permissions?
          </AccordionTrigger>
          <AccordionContent>
            Absolutely! The ERP includes a role-based access system. 
            You can assign roles to users, control what modules they can access, 
            and define specific permissions to ensure data security and compliance.
          </AccordionContent>
        </AccordionItem>

        {/* Q5 */}
        <AccordionItem value="q5">
          <AccordionTrigger>
            Is the ERP system secure for sensitive company data?
          </AccordionTrigger>
          <AccordionContent>
            Yes. The ERP uses industry-standard encryption, secure authentication, 
            and audit logs to protect sensitive information. Your data is safe, 
            and all transactions are fully traceable.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

import React from "react";
import Form from "@rjsf/mui";
import Validator from "@rjsf/validator-ajv8";
import { companySchema, companyUiSchema } from "../schemas";

const CompanyForm: React.FC = () => {
  const handleSubmit = async ({ formData }: any) => {
    console.log("Company Form Data:", formData);

   //Prepare DynamicFormTemplate payload
const dynamicTemplatePayload = {
  FormName: "Company Form",
  JsonSchema: JSON.stringify(companySchema),
  UISchema: JSON.stringify(companyUiSchema),
  FormData: JSON.stringify({}), // <-- Add this: empty object or default data
  InsertEndPointUrl: "/api/data-collection",
  Roles: "Admin,HR",
  TenantId: crypto.randomUUID(), // Or from your app context
  CreatedDate: new Date(),
  CreatedById: "sampleUserId",
  CreatedByName: "sampleUser",
  LastModifiedDate: new Date(),
  LastModifiedById: "sampleUserId",
  LastModifiedByName: "sampleUser",
  IsActive: true,
  IsDeleted: false,
};


    //Use the correct API endpoint
    const response = await fetch(
      "http://localhost:7053/api/dynamic-form-templates",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dynamicTemplatePayload),
      }
    );

    const text = await response.text();
    if (!response.ok) {
      console.error("API Error:", text);
      alert("Failed to create template: " + text);
      return;
    }

    console.log("Template Created Successfully");

    alert("Company form submitted successfully!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Company Form</h2>
      <Form
        schema={companySchema}
        uiSchema={companyUiSchema}
        validator={Validator}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default CompanyForm;

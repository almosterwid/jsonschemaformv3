import React from "react";
import Form from "@rjsf/mui";
import Validator from "@rjsf/validator-ajv8";
import { jobSchema, jobUiSchema } from "../schemas";

const JobForm: React.FC = () => {
  const handleSubmit = async ({ formData }: any) => {
    console.log("Job Form Data:", formData);

    const dynamicTemplatePayload = {
      FormName: "Job Form",
      JsonSchema: JSON.stringify(jobSchema),
      UISchema: JSON.stringify(jobUiSchema),
      InsertEndPointUrl: "/api/data-collection",
      Roles: "Admin",
      TenantId: crypto.randomUUID(),
      CreatedDate: new Date(),
      CreatedById: "sampleUserId",
      CreatedByName: "sampleUser",
      LastModifiedDate: new Date(),
      LastModifiedById: "sampleUserId",
      LastModifiedByName: "sampleUser",
      IsActive: true,
      IsDeleted: false,
    };

    const templateResponse = await fetch(
      "https://localhost:7053/api/CreateDynamicFormTemplate",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dynamicTemplatePayload),
      }
    );

    const templateResult = await templateResponse.json();
    console.log("Template Created:", templateResult);

    const dataCollectionPayload = {
      DynamicFormTemplateId: templateResult.DynamicFormTemplateId,
      SubmittedData: JSON.stringify(formData),
      TenantId: dynamicTemplatePayload.TenantId,
      CreatedDate: new Date(),
      SubmittedByName: "sampleUser",
      LastModifiedDate: new Date(),
      LasModifiedById: "sampleUserId",
      IsActive: true,
      IsDeleted: false,
    };

    const dataResponse = await fetch(
      "https://localhost:7053/api/CreateDataCollection",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataCollectionPayload),
      }
    );

    const dataResult = await dataResponse.json();
    console.log("Data Collection Created:", dataResult);

    alert("Job form submitted successfully!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Job Form</h2>
      <Form
        schema={jobSchema}
        uiSchema={jobUiSchema}
        validator={Validator}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default JobForm;

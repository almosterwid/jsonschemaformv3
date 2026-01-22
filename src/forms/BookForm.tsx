import React from "react";
import Form from "@rjsf/mui";
import Validator from "@rjsf/validator-ajv8";
import { bookSchema, bookUiSchema } from "../schemas";

const BookForm: React.FC = () => {
  const handleSubmit = async ({ formData }: any) => {
    console.log("Book Form Data:", formData);

    // DynamicFormTemplate
    const dynamicTemplatePayload = {
      FormName: "Book Form",
      JsonSchema: JSON.stringify(bookSchema),
      UISchema: JSON.stringify(bookUiSchema),
      InsertEndPointUrl: "/api/data-collection",
      Roles: "Admin,Editor",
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

    // DataCollection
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

    alert("Book form submitted successfully!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Book Form</h2>
      <Form
        schema={bookSchema}
        uiSchema={bookUiSchema}
        validator={Validator}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default BookForm;

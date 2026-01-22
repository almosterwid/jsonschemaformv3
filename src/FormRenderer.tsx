import React from "react";
import Form from "@rjsf/mui";
import { bookSchema, jobSchema, companySchema, companyUiSchema } from "./schemas";
import Validator from "@rjsf/validator-ajv8"; // FIXED: default import
import type { JSONSchema7 } from "json-schema";

type FormType = "book" | "job" | "company";

interface FormRendererProps {
  type: FormType;
}

const schemaMap: Record<FormType, JSONSchema7> = {
  book: bookSchema,
  job: jobSchema,
  company: companySchema,
};

const uiSchemaMap: Partial<Record<FormType, any>> = {
  company: companyUiSchema,
};

const FormRenderer: React.FC<FormRendererProps> = ({ type }) => {
  const schema = schemaMap[type];
  const uiSchema = uiSchemaMap[type] || {};

  const handleSubmit = ({ formData }: any) => {
    console.log("Form Data:", formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <Form
      schema={schema}
      uiSchema={uiSchema}
      onSubmit={handleSubmit}
      validator={Validator} // pass default import
      showErrorList={false}
    />
  );
};

export default FormRenderer;

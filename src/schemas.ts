import type { JSONSchema7 } from "json-schema";

// ------------------- BOOK FORM -------------------
export const bookSchema: JSONSchema7 = {
  title: "Book",
  type: "object" as const, // <-- fix here
  required: ["title", "author"],
  properties: {
    bookid: { type: "string" as const, title: "Book ID" },
    title: { type: "string" as const, title: "Title" },
    subtitle: { type: "string" as const, title: "Subtitle" },
    author: { type: "string" as const, title: "Author" },
    publisher: { type: "string" as const, title: "Publisher" },
    publisheddate: { type: "string" as const, title: "Published Date" },
    isbn10: { type: "string" as const, title: "ISBN-10", minLength: 10, maxLength: 10 },
    language: { type: "string" as const, title: "Language" },
    pages: { type: "number" as const, title: "Pages" },
    booktype: { type: "string" as const, title: "Book Type", enum: ["fiction", "non-fiction"] },
    genre: { type: "string" as const, title: "Genre(s)" },
  },
};

export const bookUiSchema = {
  pages: { "ui:widget": "updown" },
};

// ------------------- JOB FORM -------------------
export const jobSchema: JSONSchema7 = {
  title: "Job",
  type: "object" as const, // fix TS
  required: ["position", "department"],
  properties: {
    position: { type: "string" as const, title: "Position" },
    department: { type: "string" as const, title: "Department" },
    remote: { type: "boolean" as const, title: "Remote?" },
  },
};

export const jobUiSchema = {
  remote: { "ui:widget": "checkbox" },
};

// ------------------- COMPANY FORM -------------------
export const companySchema: JSONSchema7 = {
  title: "Company",
  type: "object" as const, // fix TS
  required: ["name", "industry"],
  properties: {
    name: { type: "string" as const, title: "Company Name" },
    industry: { type: "string" as const, title: "Industry" },
    employees: { type: "number" as const, title: "Number of Employees" },
    founded: { type: "string" as const, format: "date", title: "Founded" },
  },
};

export const companyUiSchema = {
  founded: { "ui:widget": "alt-date" },
};

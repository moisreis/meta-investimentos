/**
 * @summary
 * Describes Brand.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Brand metadata constants for **Meta Investimentos**.
//
// The keys are the brand's own names, so a reader sees which
// value is the legal entity and which is the commercial one
// without cross-referencing the constant that holds them.
export const BRAND = {
  // Short commercial brand name.
  SHORT_NAME: "Meta Investimentos",

  // Official corporate entity name.
  LEGAL_NAME:
    "Meta Consultoria de Investimentos Institucionais Ltda",

  // Corporate tax identifier registration number.
  CODE: "34.369.665/0001-99",

  // Primary customer service contact telephone.
  PHONE: "(74) 981-399-579",

  // Physical corporate headquarters address.
  ADDRESS: "",

  // Official corporate contact email address.
  EMAIL: "mr.investing@outlook.com",

  // Official public corporate portal address.
  SITE: "https://www.investingmeta.com.br/",
} as const

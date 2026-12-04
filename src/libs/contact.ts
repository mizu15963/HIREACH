// お問い合わせの受け付け（サーバー側でだけ使う。仕様: docs/contact.md）
// 入力のチェック → Turnstile（自動送信よけ）の確認 → microCMS の contacts API に下書きで保存
import { createClient } from "microcms-js-sdk";
import {
  MICROCMS_API_KEY,
  MICROCMS_SERVICE_DOMAIN,
  TURNSTILE_SECRET_KEY,
  TURNSTILE_SITE_KEY,
} from "astro:env/server";
import { CONTACT } from "@constants/index.ts";
import { contactLabel, contactSelectOptions } from "@libs/schema.ts";

export type ContactInput = {
  category: string;
  company: string;
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput | "form", string>>;

export const emptyContact: ContactInput = {
  category: "",
  company: "",
  name: "",
  email: "",
  message: "",
};

// 4つの変数がそろっているか（そろうまでフォームは「準備中」と表示し、保存しない）
export const contactAvailable = Boolean(
  MICROCMS_SERVICE_DOMAIN && MICROCMS_API_KEY && TURNSTILE_SITE_KEY && TURNSTILE_SECRET_KEY,
);

export const turnstileSiteKey = TURNSTILE_SITE_KEY ?? "";

export const emailFormatMessage = `${contactLabel("email")}の形式が正しくありません。`;

export const readContactForm = (form: FormData): ContactInput => ({
  category: String(form.get("category") ?? ""),
  company: String(form.get("company") ?? "").trim(),
  name: String(form.get("name") ?? "").trim(),
  email: String(form.get("email") ?? "").trim(),
  message: String(form.get("message") ?? "").trim(),
});

// 入力のチェック。問題があれば項目ごとのエラー文を返す
export const validateContact = (input: ContactInput): ContactErrors => {
  const errors: ContactErrors = {};
  const tooLong = (fieldId: keyof typeof CONTACT.maxLength) =>
    `${contactLabel(fieldId)}は${CONTACT.maxLength[fieldId]}文字以内で入力してください。`;

  if (!contactSelectOptions("category").includes(input.category))
    errors.category = `${contactLabel("category")}を選んでください。`;
  if (input.company.length > CONTACT.maxLength.company) errors.company = tooLong("company");
  if (!input.name) errors.name = `${contactLabel("name")}を入力してください。`;
  else if (input.name.length > CONTACT.maxLength.name) errors.name = tooLong("name");
  if (!input.email) errors.email = `${contactLabel("email")}を入力してください。`;
  else if (input.email.length > CONTACT.maxLength.email) errors.email = tooLong("email");
  else if (!new RegExp(CONTACT.emailPattern).test(input.email)) errors.email = emailFormatMessage;
  if (!input.message) errors.message = `${contactLabel("message")}を入力してください。`;
  else if (input.message.length > CONTACT.maxLength.message) errors.message = tooLong("message");
  return errors;
};

// Turnstile の確認（https://developers.cloudflare.com/turnstile/get-started/server-side-validation/）
export const verifyTurnstile = async (token: string, ip: string | null) => {
  if (!token || !TURNSTILE_SECRET_KEY) return false;
  const body = new FormData();
  body.append("secret", TURNSTILE_SECRET_KEY);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
};

// microCMS に下書きで保存する（サイトに公開されることはない）
export const saveContact = async (input: ContactInput) => {
  const client = createClient({
    serviceDomain: MICROCMS_SERVICE_DOMAIN ?? "",
    apiKey: MICROCMS_API_KEY ?? "",
  });
  await client.create({
    endpoint: CONTACT.endpoint,
    isDraft: true,
    content: {
      // セレクトの値は配列で送る
      category: [input.category],
      company: input.company,
      name: input.name,
      email: input.email,
      message: input.message,
    },
  });
};

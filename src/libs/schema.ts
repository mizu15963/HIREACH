// microCMS の項目定義（schema/contacts.json）を読み込むヘルパー
// schema/ のファイルは microCMS の「スキーマの書き出し」と同じ形式。管理画面で項目を変えたら書き出して上書きする
import contactsSchema from "@schema/contacts.json";

type SchemaField = {
  fieldId: string;
  name: string;
  kind: string;
  selectItems?: { id: string; value: string }[];
};

const contactFields = contactsSchema.apiFields as SchemaField[];
const contactFieldById = new Map(contactFields.map((field) => [field.fieldId, field]));

// お問い合わせフォームの項目名（スキーマの表示名そのまま）
export const contactLabel = (fieldId: string) =>
  contactFieldById.get(fieldId)?.name ?? fieldId;

// セレクト項目の選択肢（スキーマの並び順）
export const contactSelectOptions = (fieldId: string) =>
  (contactFieldById.get(fieldId)?.selectItems ?? []).map((item) => item.value);

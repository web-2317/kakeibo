```mermaid
erDiagram

accounts {
    int id PK
    string name
    int balance
}

transactions {
    int id PK
    int account_id FK "どの口座の取引か"
    string type "取引種別（'income' or 'expense'）"
    int amount "金額"
    string category "カテゴリ（食費、給与など）"
    text description "メモ"
    datetime transaction_date "取引日時"
}

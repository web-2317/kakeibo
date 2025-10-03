CREATE TABLE IF NOT EXISTS accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    balance INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    account_id INT NOT NULL, 
    category VARCHAR(255) NOT NULL,
    amount INT NOT NULL,
    description TEXT,
    transaction_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_id) REFERENCES accounts(id)
);

INSERT INTO accounts (name, balance) VALUES
('現金', 50000),         -- このレコードのidは 1 になる
('銀行口座', 200000);   -- このレコードのidは 2 になる

-- transactionsテーブルにデータを追加 (★ここを修正)
-- account_idカラムに、どの口座からの支出かを示すID (1:現金, 2:銀行口座) を指定する
INSERT INTO transactions (account_id, category, amount, description, transaction_date) VALUES
(1, '食費', 1500, 'コンビニで昼食', '2025-10-01'),        -- 現金(id:1)からの支出
(1, '交通費', 800, '電車代', '2025-10-01'),              -- 現金(id:1)からの支出
(2, '趣味', 5000, '書籍購入', '2025-10-02');             -- 銀行口座(id:2)からの支出
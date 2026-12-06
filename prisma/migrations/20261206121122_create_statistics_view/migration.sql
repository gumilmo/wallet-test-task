-- This is an empty migration.

-- View for store statistics
CREATE MATERIALIZED VIEW monthly_stats AS
SELECT 
    a.user_id,
    account_info.account_id AS account_id,
    SUM(CASE 
      WHEN account_id = t.account_to OR t.account_from IS NULL THEN t.amount
      ELSE 0 
    END) AS income,
    SUM(CASE 
      WHEN account_id = t.account_from OR t.account_to IS NULL THEN t.amount
      ELSE 0
    END) AS expense,
    DATE_TRUNC('month', "t"."created_at")::DATE AS month_begin,
    COUNT(*) AS total
FROM transactions AS t CROSS JOIN LATERAL (
    VALUES (t.account_from), (t.account_to)
) AS account_info(account_id)
JOIN accounts AS a ON a.id = account_info.account_id
GROUP BY
    DATE_TRUNC('month', t.created_at),
    a.user_id,
    account_id
ORDER BY month_begin DESC
WITH DATA;

-- Create index by user_id
CREATE UNIQUE INDEX idx_monthly_stats_user_id ON monthly_stats (user_id, month_begin, account_id);

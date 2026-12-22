// Sample tables shared by /sql-test and /sql-practice. Every run starts from a fresh copy.
window.SQL_SEED=(()=>{
const SEED=`
CREATE TABLE departments(id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Sales'),(3,'Marketing'),(4,'HR');
CREATE TABLE employees(id INTEGER PRIMARY KEY, name TEXT, email TEXT, dept_id INTEGER, manager_id INTEGER, salary INTEGER, hire_date TEXT);
INSERT INTO employees VALUES
(1,'Asha','asha@co.com',1,NULL,150000,'2019-03-01'),(2,'Ben','ben@co.com',1,1,120000,'2020-06-15'),
(3,'Chen','chen@co.com',1,1,120000,'2021-01-10'),(4,'Dev','dev@co.com',1,2,95000,'2022-07-01'),
(5,'Ema','ema@co.com',1,2,130000,'2023-02-20'),(6,'Farah','farah@co.com',2,NULL,110000,'2018-11-05'),
(7,'Gil','gil@co.com',2,6,70000,'2021-09-12'),(8,'Hana','hana@co.com',2,6,70000,'2022-03-03'),
(9,'Ivan','ivan@co.com',2,6,82000,'2024-01-08'),(10,'Jia','jia@co.com',3,NULL,90000,'2020-04-18'),
(11,'Kofi','kofi@co.com',3,10,96000,'2023-05-30'),(12,'Lena','ben@co.com',3,10,60000,'2025-08-01'),
(13,'Mo','mo@co.com',NULL,1,50000,'2026-01-15');
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, city TEXT, referee_id INTEGER, signup_date TEXT);
INSERT INTO customers VALUES
(1,'Will','Houston',NULL,'2025-01-05'),(2,'Jane','Austin',NULL,'2025-02-11'),(3,'Alex','Houston',2,'2025-03-20'),
(4,'Bill','Dallas',NULL,'2025-05-02'),(5,'Zack','Austin',1,'2025-07-19'),(6,'Mark','Houston',2,'2025-09-30'),
(7,'Nina','Dallas',5,'2026-01-12'),(8,'Omar','Austin',NULL,'2026-02-14');
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
INSERT INTO products VALUES
(1,'Laptop','Electronics',899),(2,'Headphones','Electronics',79),(3,'Phone case','Electronics',15),
(4,'Desk','Furniture',249),(5,'Chair','Furniture',120),(6,'Notebook','Office',4.5),
(7,'Pen pack','Office',9.99),(8,'Monitor','Electronics',189);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, status TEXT, amount REAL);
INSERT INTO orders(id,customer_id,order_date,status) VALUES
(101,1,'2025-11-20','delivered'),(102,1,'2026-01-08','delivered'),(103,1,'2026-03-14','delivered'),
(104,2,'2026-01-22','delivered'),(105,2,'2026-02-05','cancelled'),(106,3,'2026-02-11','delivered'),
(107,3,'2026-04-02','delivered'),(108,5,'2026-02-27','delivered'),(109,5,'2026-03-03','delivered'),
(110,5,'2026-05-19','delivered'),(111,6,'2026-03-21','delivered'),(112,6,'2026-04-18','returned'),
(113,7,'2026-05-02','delivered'),(114,7,'2026-06-10','delivered');
CREATE TABLE order_items(order_id INTEGER, product_id INTEGER, qty INTEGER);
INSERT INTO order_items VALUES
(101,1,1),(101,2,1),(102,3,2),(103,8,1),(104,6,10),(104,7,2),(105,4,1),(106,1,1),(106,3,1),(107,2,1),
(108,1,1),(108,2,2),(108,3,1),(108,8,1),(109,5,2),(110,6,5),(111,4,1),(111,5,1),(112,2,1),(113,7,3),(114,8,2);
UPDATE orders SET amount=(SELECT ROUND(SUM(oi.qty*p.price),2) FROM order_items oi JOIN products p ON p.id=oi.product_id WHERE oi.order_id=orders.id);
CREATE TABLE transactions(id INTEGER PRIMARY KEY, user_id INTEGER, amount REAL, txn_date TEXT);
INSERT INTO transactions VALUES
(1,111,100.50,'2026-01-08'),(2,111,55.00,'2026-01-10'),(3,121,36.00,'2026-01-18'),(4,145,24.99,'2026-01-26'),
(5,111,89.60,'2026-02-05'),(6,145,45.30,'2026-02-28'),(7,121,22.20,'2026-04-01'),(8,121,67.90,'2026-04-03'),
(9,263,156.00,'2026-04-11'),(10,145,68.00,'2026-05-02'),(11,111,12.00,'2026-05-09');
CREATE TABLE logins(user_id INTEGER, login_date TEXT);
INSERT INTO logins VALUES
(1,'2026-03-01'),(1,'2026-03-02'),(1,'2026-03-03'),(1,'2026-03-05'),(1,'2026-04-07'),
(2,'2026-03-01'),(2,'2026-03-03'),(2,'2026-04-02'),(2,'2026-05-11'),
(3,'2026-03-02'),(3,'2026-03-03'),(3,'2026-03-03'),(3,'2026-04-10'),
(4,'2026-04-01'),(4,'2026-04-02'),(4,'2026-04-03'),(4,'2026-04-04'),
(5,'2026-05-03');`;
return SEED})();
window.SQL_TABLES=['employees','departments','customers','orders','order_items','products','transactions','logins'];

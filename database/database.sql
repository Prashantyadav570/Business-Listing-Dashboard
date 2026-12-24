# create database
CREATE DATABASE business_dashboard;
USE business_dashboard;

#create table
CREATE TABLE listing_master (
id INT AUTO_INCREMENT PRIMARY KEY,
business_name VARCHAR(255),
category VARCHAR(100),
city VARCHAR(100),
address TEXT,
phone VARCHAR(50),
source VARCHAR(100),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

#select data
SELECT * FROM listing_master;

DESCRIBE listing_master;



 
 
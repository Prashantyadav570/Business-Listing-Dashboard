# Total Business
SELECT COUNT(*) AS total_businesses
FROM listing_master;

#Businesses by City
SELECT city, COUNT(*) AS total
FROM listing_master
GROUP BY city
ORDER BY total DESC;

#Businesses by Category
SELECT category, COUNT(*) AS total
FROM listing_master
GROUP BY category
ORDER BY total DESC;

#Businesses by Source
SELECT source, COUNT(*) AS total
FROM listing_master
GROUP BY source
ORDER BY total DESC;

#Search Businesses
SELECT *
FROM listing_master
WHERE city = 'Mumbai';
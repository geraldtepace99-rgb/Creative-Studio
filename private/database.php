<?php
declare(strict_types=1);

$host    = '127.0.0.1';
$port    = '3306';
$dbName  = 'creative_studio';
$dbUser  = 'root';      // change for your setup
$dbPass  = '';          // XAMPP default is empty; set your own if you have one

$dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset=utf8mb4";

return new PDO($dsn, $dbUser, $dbPass, [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
               
               CREATE USER 'studio_user'@'localhost' IDENTIFIED BY 'a-strong-password';
GRANT SELECT, INSERT ON creative_studio.* TO 'studio_user'@'localhost';
]);

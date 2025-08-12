<?php
// Database configuration for eCommerce project
$host = "localhost"; // Database host
$user = "root";      // MySQL username
$pass = "";          // MySQL password
$dbname = "ecommerce"; // Database name

// Create connection
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>

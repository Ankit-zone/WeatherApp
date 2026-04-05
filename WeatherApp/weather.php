<?php

$city = $_GET['city'] ?? 'Greater Noida';
$apiKey = "0364358840fed70a2a9202da00141db2";

$url = "https://api.openweathermap.org/data/2.5/weather?q=$city&appid=$apiKey&units=metric";

$response = file_get_contents($url);
$data = json_decode($response, true);

$result = [
    "location" => $data['name'],
    "temp" => $data['main']['temp'],
    "condition" => $data['weather'][0]['main'],
    "forecast" => [
        ["day" => "Sun", "temp" => rand(20,30)],
        ["day" => "Mon", "temp" => rand(20,30)],
        ["day" => "Tue", "temp" => rand(20,30)],
        ["day" => "Wed", "temp" => rand(20,30)],
        ["day" => "Thu", "temp" => rand(20,30)],
    ]
];

header('Content-Type: application/json');
echo json_encode($result);
?>
<?php
ini_set('display_errors', 1);
// error_reporting(E_ALL);

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');

include_once 'database/configuration.php';
include_once 'database/connection.php';
include_once 'utils/general_functions.php';
include_once 'utils/myquery.php';

try {

    $database = new Connection();
    $db = $database->openConnection();

    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $search = isset($_GET['search']) ? trim($_GET['search']) : '';

    if ($search !== '') {

        $sql = "SELECT * FROM airline
                WHERE `airline_name` LIKE :search
                   OR `iata` LIKE :search
                   OR `icao` LIKE :search
                   OR `country` LIKE :search
                ORDER BY `airline_name` ASC
                LIMIT 100";

        $statement = $db->prepare($sql);

        $statement->execute([
            ':search' => '%' . $search . '%'
        ]);

    } else {

        $sql = "SELECT * FROM airline
                WHERE `id` > 0
                ORDER BY `airline_name` ASC
                LIMIT 100";

        $statement = $db->query($sql);
    }

    $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data" => $result,
        "count" => count($result),
        "search" => $search
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "error" => true,
        "message" => $e->getMessage(),
        "file" => $e->getFile(),
        "line" => $e->getLine()
    ]);
}
?>
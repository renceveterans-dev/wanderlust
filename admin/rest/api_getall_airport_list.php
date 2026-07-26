<?php

    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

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
        $sql = "SELECT * FROM airport 
                WHERE `code` LIKE :search 
                   OR `airport_name` LIKE :search 
                   OR `city` LIKE :search
                ORDER BY `airport_name` ASC
                LIMIT 100";

        $statement = $db->prepare($sql);
        $statement->execute([
            ':search' => '%' . $search . '%'
        ]);
    } else {
        $sql = "SELECT * FROM airport 
                WHERE `id` > 0
                ORDER BY `airport_name` ASC
                LIMIT 100";

        $statement = $db->query($sql);
    }

    $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "data" => $result,
        "count" => count($result),
        "search" => $search
    ]);

} catch (Throwable $e) {
    // http_response_code(500);

    // echo json_encode([
    //     "error" => true,
    //     "message" => $e->getMessage(),
    //     "file" => $e->getFile(),
    //     "line" => $e->getLine()
    // ]);
}
?>
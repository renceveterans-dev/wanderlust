<?php
    set_time_limit(0);
    ini_set('allow_url_fopen', 1);
    ini_set('display_errors', 1);

    // 1. Allow the origin
    header('Access-Control-Allow-Origin: *');

    // 2. FIXED: Allow the Content-Type header and standard HTTP methods
    header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

    // 3. FIXED: Handle the OPTIONS preflight request early
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        // Exit early with a 200 OK status code so the browser knows it can proceed with the real request
        http_response_code(200);
        exit();
    }

    // Tell the browser the actual response payload format
    header('Content-Type: application/json');
    date_default_timezone_set("Asia/Manila");

    // ... rest of your code (include files, DB connection, query logic)

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    // GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data, true);

    // Ensure ID falls back gracefully if missing or empty
    $id = isset($_POST['id']) ? trim($_POST['id']) : 0;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    // FIXED: Changed query to use safe named placeholder parameters (:id)
    $sql = "SELECT * FROM booking WHERE id = :id AND deleted = 0 LIMIT 1";

    // FIXED: Preparing statement to eliminate SQL Injection risk
    $statement = $db->prepare($sql);
    $statement->bindValue(':id', $id, is_numeric($id) ? PDO::PARAM_INT : PDO::PARAM_STR);
    $statement->execute();
    
    // Explicitly fetch as an associative array
    $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    // FIXED: Returning clean, valid JSON even if nothing is found
    if (count($result) == 0) {
        $messageArr['status'] = 'error';
        $messageArr['message'] = 'No booking records found.';
        $messageArr['data'] = null;
        echo safe_json_encode($messageArr);
        return;
    }

    $data = $result[0];
    $messageArr['status'] = 'success';
    $messageArr['data'] = $data;
    
    echo safe_json_encode($messageArr);
?>
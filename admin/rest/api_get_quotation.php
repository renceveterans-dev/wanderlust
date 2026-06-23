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

    // ... rest of your code (include files, DB connection, query logic));

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);

    $id = isset($_POST['id']) ? trim($_POST['id']) : 0;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();


    $sql = "SELECT * FROM tour_quotation WHERE id = '".$id ."' AND deleted = 0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result[0];
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>
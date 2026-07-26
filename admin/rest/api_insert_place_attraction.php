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

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);
    $_REQUEST = json_decode($post_data,  true);
   

    /*Single insert rates*/


    $title  = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "hello";
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : '2 guests';
    $label = isset($_REQUEST['label']) ? trim($_REQUEST['label']) : '2 guests';
    $entranceFee_local = isset($_REQUEST['entranceFee_local']) ? $_REQUEST['entranceFee_local'] : 5;
    $entranceFee_foreign = isset($_REQUEST['entranceFee_foreign']) ? $_REQUEST['entranceFee_foreign'] : 5;
    $environmentalFee = isset($_REQUEST['environmentalFee']) ? $_REQUEST['environmentalFee'] : 4;
    $parkingFee = isset($_REQUEST['parkingFee']) ? $_REQUEST['parkingFee'] : "dddd";
    $locationId = isset($_REQUEST['locationId']) ? $_REQUEST['locationId'] : 1;
    $categoryId = isset($_REQUEST['categoryId']) ? $_REQUEST['categoryId'] : 1;
    $address = isset($_REQUEST['address']) ? trim($_REQUEST['address']) : '2 guests';

   

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM place_attraction WHERE title = '".$title ."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) > 0 ){
        $messageArr['data'] = [];
        $messageArr['error_msg'] = "Duplicate insertion.";
        echo safe_json_encode( $messageArr);
        return;
    }


    $data = array();
    $where = array();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['entranceFee_local'] = $entranceFee_local;
    $data['entranceFee_foreign'] = $entranceFee_foreign;
    $data['entranceFee_night'] = 0;
    $data['environmentalFee'] = $environmentalFee;
    $data['parkingFee'] = $parkingFee;
    $data['categoryId'] = $categoryId;
    $data['locationId'] = $locationId;


    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("place_attraction", $data, MyQuery::INSERT);


    $sql = "SELECT * FROM place_attraction WHERE id > 0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>
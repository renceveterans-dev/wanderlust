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
    print_r($_POST);

    /*Single insert rates*/
    $rateArr = array();

    $tourId = isset($_POST['tourId']) ? trim($_POST['tourId']) : 0;
    $guestCount  = isset($_REQUEST['guestCount']) ? trim($_REQUEST['guestCount']) : 1;
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : '2 guests';
    $rateArr = isset($_POST['rates']) ? $_POST['rates'] : [] ;
    

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();
booking

    $sql = "SELECT * FROM tour_ WHERE tourId = ". $tourId;

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) != 0 ){
        echo "Duplicate rates insertion for this tour package.";
        return;
    }



    foreach ($rateArr as $rate) {
      
        $data = array();
        $where = array();

        $data['tourId'] =  $tourId;
        $data['guestCount'] = $rate['guestCount'];
        $data['description'] = $rate['guestCount'] .' '. ( (int) $rate['guestCount']>1 ? 'guests':'guest' );
        $data['rate'] = $rate['rate'];

        /*$where['id'] = $id;*/
        $myQuery = new MyQuery();
        $myQuery->prepare();

        $myQuery->executeQuery("tour_rate", $data, MyQuery::INSERT);

    }


    $sql = "SELECT * FROM tour_rate WHERE id > 0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result;
    $messageArr['status'] = "success";
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>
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
    $id  = isset($_REQUEST['id']) ? trim($_REQUEST['id']) : 0;
    $title  = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "title";
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : 'description';
    $label = isset($_REQUEST['label']) ? trim($_REQUEST['label']) : 'label';
    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : 5;
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['endDate'] : 4;
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : 0;
    $adult = isset($_REQUEST['adult']) ? $_REQUEST['adult'] : 0;
    $child = isset($_REQUEST['child']) ? $_REQUEST['child'] : 0;
    $infant = isset($_REQUEST['infant']) ? $_REQUEST['infant'] : 0;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $packageNetRate = isset($_REQUEST['packageNetRate']) ? $_REQUEST['packageNetRate'] : 1;
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'] : 0;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList']) ? $_REQUEST['itineraryAdvanceRateList'] : 1;
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data = array();
    $where = array();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['startDate'] = @date("Y-m-d H:i:s", strtotime($startDate));
    $data['endDate'] = @date("Y-m-d H:i:s", strtotime($endDate));
    $data['guestCount'] = (int) $guestCount;
    $data['adult'] = (int) $adult;
    $data['child'] = (int) $child;
    $data['infant'] = (int) $infant;
    $data["itineraryAdvanceRateList"] = stripcslashes(json_encode($itineraryAdvanceRateList, true));
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['packageRate'] = $packageNetRate;
    $data['packagePerPersonRate'] = (float) $packagePerPersonRate;
    $data['tourCategoryId'] = (int) $tourCategoryId;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");


    //echo safe_json_encode($data);
   
    $where['id'] = $id;

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_quotation", $data, MyQuery::UPDATE, $where);

    $sql = "SELECT * FROM tour_quotation WHERE id = ". $id." AND title = '".$title."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['status'] = "error";
        $messageArr['message'] = "0 Results";
        echo safe_json_encode( $messageArr);
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Quotation successfully updated.";
    echo safe_json_encode( $messageArr);
        
 

?>
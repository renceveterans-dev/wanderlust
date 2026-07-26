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
    $title  = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "";
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : "";
    $label = isset($_REQUEST['label']) ? trim($_REQUEST['label']) : "";
    $duration = isset($_REQUEST['duration']) ? $_REQUEST['duration'] : "";
    $cancellation = isset($_REQUEST['cancellation']) ? $_REQUEST['cancellation'] : "";
    $page = isset($_REQUEST['page']) ? $_REQUEST['page'] : "";
    $url = isset($_REQUEST['url']) ? $_REQUEST['url'] : "";
    $cover = isset($_REQUEST['cover']) ? $_REQUEST['cover'] : "";
    $itineraryInclusion = isset($_REQUEST['itineraryInclusion']) ? $_REQUEST['itineraryInclusion'] : "";
    $itineraryExclusion = isset($_REQUEST['itineraryExclusion']) ? $_REQUEST['itineraryExclusion'] : "";
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList']) ? $_REQUEST['itineraryAdvanceRateList'] : 1;
    $noteItemList = isset($_REQUEST['noteItemList']) ? $_REQUEST['noteItemList'] : "";
    $addonList = isset($_REQUEST['addonList']) ? $_REQUEST['addonList'] : "";
    $reviewList = isset($_REQUEST['reviewList']) ? $_REQUEST['reviewList'] : "";
    $imageList = isset($_REQUEST['imageList']) ? $_REQUEST['imageList'] : "";
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;
    $tourTypeId = isset($_REQUEST['tourTypeId']) ? $_REQUEST['tourTypeId'] : 0;
    $published = isset($_REQUEST['published']) ? $_REQUEST['published'] : 0;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data = array();
    $where = array();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['duration'] = $duration;
    $data['cancellation'] = $cancellation;
    $data['page'] = $page;
    $data['url'] = $url;
    $data['cover'] = $cover;
    $data["itineraryAdvanceRateList"] = stripcslashes(json_encode($itineraryAdvanceRateList, true));
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['imageList'] = stripslashes(json_encode($imageList, true));
    $data['reviewList'] = stripslashes(json_encode($reviewList, true));
    $data['itineraryInclusion'] = stripslashes(json_encode($itineraryInclusion, true));
    $data['itineraryExclusion'] = stripslashes(json_encode($itineraryExclusion, true));
    $data['noteItemList'] = stripslashes(json_encode($noteItemList, true));
    $data['addonList'] = stripslashes(json_encode($addonList, true));
    $data['tourCategoryId'] = (int) $tourCategoryId;
    $data['tourTypeId'] = (int) $tourTypeId;
    $data['published'] = $published;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");

    //echo safe_json_encode($data);
  
    $where['id'] = $id;

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_package", $data, MyQuery::UPDATE, $where);

    $sql = "SELECT * FROM tour_package WHERE id = ". $id." AND title = '".$title."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['status'] = "error";
        $messageArr['where'] = $where;
        $messageArr['message'] = "0 Results";
        echo safe_json_encode( $messageArr);
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    $messageArr['where'] = $where;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Package successfully updated.";
    echo safe_json_encode( $messageArr);
        
 

?>
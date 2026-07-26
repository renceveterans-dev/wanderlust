<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header("Access-Control-Allow-Headers: Content-Type");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data, true);
    $_REQUEST = json_decode($post_data, true);
   
    /*Single insert rates*/
    $title  = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "title";
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : 'description';
    $label = isset($_REQUEST['label']) ? trim($_REQUEST['label']) : 'label';
    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : 5;
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['itineraryEndDate'] : 4;
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : "dddd";
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $packageNetRate = isset($_REQUEST['packageNetRate']) ? $_REQUEST['packageNetRate'] : 1;
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'];
   
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM tour_quotation WHERE title = '".$title ."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) > 0 ){
        $messageArr['data'] = [];
        $messageArr['error_msg'] = "Duplicate quotation. Rename '".$title."'";
        echo safe_json_encode( $messageArr);
        return;
    }

    $data = array();
    $where = array();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['startDate'] = $startDate;
    $data['endDate'] = $endDate;
    $data['guestCount'] = $guestCount;
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['packageRate'] = $packageNetRate;
    $data['driverId'] ho= 0
    $data['HotelList'] - [];
    $data['packagePerPersonRate'] = $packagePerPersonRate;
    $data['createdBy'] =  1;
    $data['created'] = @date("Y-m-d H:i:s");
    $data['modified'] = @date("Y-m-d H:i:s");


    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_quotation", $data, MyQuery::INSERT);


    $sql = "SELECT * FROM tour_quotation WHERE title = '".$title."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Quotation successfully saved.";
    echo safe_json_encode( $messageArr);
        
 

?>
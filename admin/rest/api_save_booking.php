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
   
    $title  = isset($_REQUEST['title']) ? $_REQUEST['title']: "title";
    $description = isset($_REQUEST['description']) ? $_REQUEST['description'] : '';
    $label = isset($_REQUEST['label']) ? $_REQUEST['label'] : 'label';
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 1;
    $tourTypeId = isset($_REQUEST['tourTypeId']) ? $_REQUEST['tourTypeId'] : 1;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $itineraryInclusion = isset($_REQUEST['itineraryInclusion']) ? $_REQUEST['itineraryInclusion'] : 1;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList   ']) ? $_REQUEST['itineraryAdvanceRateList   '] : '';
    $itineraryBreakdown = isset($_REQUEST['itineraryBreakdown']) ? $_REQUEST['itineraryBreakdown'] : '';
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : 0 ;
    $adult = isset($_REQUEST['adult']) ? $_REQUEST['adult'] : 0;
    $child = isset($_REQUEST['child']) ? $_REQUEST['child'] : 0;
    $infant = isset($_REQUEST['infant']) ? $_REQUEST['infant'] : 0;
    $guestName = isset($_REQUEST['guestName']) ? $_REQUEST['guestName'] : '';
    $guestEmail = isset($_REQUEST['guestEmail']) ? $_REQUEST['guestEmail'] : '';
    $guestPhone = isset($_REQUEST['guestPhone']) ? $_REQUEST['guestPhone'] : '';
    $status = isset($_REQUEST['status']) ? $_REQUEST['status'] : '';    

    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : 5;
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['endDate'] : 4;
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : "";
    $backgroundColor = isset($_REQUEST['backgroundColor']) ? $_REQUEST['backgroundColor'] : "";
    $packageRate = isset($_REQUEST['packageRate']) ? $_REQUEST['packageRate'] : 1;
    $packageItemList = isset($_REQUEST['packageItemList']) ? $_REQUEST['packageItemList'] : 1;
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'] : 0;
    $termsOfPaymentList = isset($_REQUEST['termsOfPaymentList']) ? $_REQUEST['termsOfPaymentList'] : 0;
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;
       

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM tour_events WHERE title = '".$title ."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) > 0 ){
        $messageArr['data'] = [];
        $messageArr['error_msg'] = "Booking already exists'".$title."'";
        echo safe_json_encode( $messageArr);
        return;
    }


    $data = array();
    $where = array();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['startDate'] = @date("Y-m-d H:i:s", strtotime($startDate));
    $data['endDate'] = @date("Y-m-d H:i:s", strtotime($endDate));
    $data['backgroundColor'] = $backgroundColor;
    $data['tourCategoryId'] = $tourCategoryId;

    $data['tourTypeId'] = $tourTypeId;
    $data['guestCount'] = (int) $guestCount;
    $data['adult'] = (int) $adult;
    $data['child'] = (int) $child;
    $data['infant'] = (int) $infant;
    $data['guestName'] = $guestName;
    $data['guestEmail'] = $guestEmail;
    $data['guestPhone'] = $guestPhone;

    $data['flightArrival'] = @date("Y-m-d H:i:s", strtotime($flightArrival));
    $data['flightDeparture'] = @date("Y-m-d H:i:s", strtotime($flightDeparture));
    $data['pickupTime'] = null;
    $data['dropoffTime'] = null;
    $data['pickupLocation'] = $pickupLocation;
    $data['dropoffLocation'] = $dropoffLocation;
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['itineraryInclusion '] = stripslashes(json_encode($itineraryInclusion, true));
    $data['itineraryAdvanceRateList'] = stripslashes(json_encode($itineraryAdvanceRateList, true));
    $data['packageItemList'] =  stripslashes(json_encode($packageItemList, true));
    $data['packageRate'] = $packageRate;
    $data['packagePerPersonRate'] = $packagePerPersonRate;
    $data['termsOfPaymentList'] = $termsOfPaymentList;
    $data['status'] = $status;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");
    $data['createdBy'] =  1;
    $data['created'] = @date("Y-m-d H:i:s");

    $myQuery = new MyQuery();
    $myQuery->prepare();
    $myQuery->executeQuery("booking", $data, MyQuery::INSERT);


    $event = array();
    $where = array();

    $event['title'] = $title;
    $event['label'] = $label;
    $event['description'] = $description;
    $event['startDate'] = @date("Y-m-d H:i:s", strtotime($startDate));
    $event['endDate'] = @date("Y-m-d H:i:s", strtotime($endDate));
    $event['backgroundColor'] = $backgroundColor;
    $event['createdBy'] =  1;
    $event['created'] = @date("Y-m-d H:i:s");

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_events", $event, MyQuery::INSERT);


    $sql = "SELECT * FROM booking WHERE title = '".$title."'";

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
<?php
    set_time_limit(0);
    ini_set('allow_url_fopen', 1);
    ini_set('display_errors', 1);

    // 1. CORS Headers
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

    // Handle early OPTIONS preflight
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        http_response_code(200);
        exit();
    }

    header('Content-Type: application/json');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    // GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data, true);
    $_REQUEST = json_decode($post_data, true);
   
    $title = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "title";
    $description = isset($_REQUEST['description']) ? $_REQUEST['description'] : '';
    $label = isset($_REQUEST['label']) ? $_REQUEST['label'] : 'label';
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? (int)$_REQUEST['tourCategoryId'] : 0;
    $tourTypeId = isset($_REQUEST['tourTypeId']) ? (int)$_REQUEST['tourTypeId'] : 1;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : [];
    $itineraryInclusion = isset($_REQUEST['itineraryInclusion']) ? $_REQUEST['itineraryInclusion'] : [];
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList']) ? $_REQUEST['itineraryAdvanceRateList'] : [];
    $itineraryBreakdown = isset($_REQUEST['itineraryBreakdown']) ? $_REQUEST['itineraryBreakdown'] : '';
    $guestCount = isset($_REQUEST['guestCount']) ? (int)$_REQUEST['guestCount'] : 0;
    $adult = isset($_REQUEST['adult']) ? (int)$_REQUEST['adult'] : 0;
    $child = isset($_REQUEST['child']) ? (int)$_REQUEST['child'] : 0;
    $infant = isset($_REQUEST['infant']) ? (int)$_REQUEST['infant'] : 0;
    $guestName = isset($_REQUEST['guestName']) ? $_REQUEST['guestName'] : '';
    $guestEmail = isset($_REQUEST['guestEmail']) ? $_REQUEST['guestEmail'] : '';
    $guestPhone = isset($_REQUEST['guestPhone']) ? $_REQUEST['guestPhone'] : '';
    $status = isset($_REQUEST['status']) ? $_REQUEST['status'] : '';    

    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : '';
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['endDate'] : '';
    $backgroundColor = isset($_REQUEST['backgroundColor']) ? $_REQUEST['backgroundColor'] : "";
    $packageRate = isset($_REQUEST['packageRate']) ? $_REQUEST['packageRate'] : 0;
    $packageItemList = isset($_REQUEST['packageItemList']) ? $_REQUEST['packageItemList'] : [];
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'] : 0;
    $termsOfPaymentList = isset($_REQUEST['termsOfPaymentList']) ? $_REQUEST['termsOfPaymentList'] : '';

    // FIXED: Safely extracting previously undefined parameters from request mapping payload
    $flightArrival = isset($_REQUEST['flightArrival']) ? $_REQUEST['flightArrival'] : null;
    $flightDeparture = isset($_REQUEST['flightDeparture']) ? $_REQUEST['flightDeparture'] : null;
    $pickupLocation = isset($_REQUEST['pickupLocation']) ? $_REQUEST['pickupLocation'] : '';
    $dropoffLocation = isset($_REQUEST['dropoffLocation']) ? $_REQUEST['dropoffLocation'] : '';

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    // FIXED: Using Prepared Statements to resolve SQL injection vulnerabilities
    $checkSql = "SELECT * FROM tour_events WHERE title = :title";
    $stmtCheck = $db->prepare($checkSql);
    $stmtCheck->execute([':title' => $title]);
    $result = $stmtCheck->fetchAll(PDO::FETCH_ASSOC);

    if (count($result) > 0) {
        $messageArr['status'] = 'error';
        $messageArr['data'] = [];
        $messageArr['error_msg'] = "Booking already exists '" . $title . "'";
        echo safe_json_encode($messageArr);
        return;
    }

    $data = array();
    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['startDate'] = !empty($startDate) ? date("Y-m-d H:i:s", strtotime($startDate)) : null;
    $data['endDate'] = !empty($endDate) ? date("Y-m-d H:i:s", strtotime($endDate)) : null;
    $data['backgroundColor'] = $backgroundColor;
    $data['tourCategoryId'] = $tourCategoryId;
    $data['tourTypeId'] = $tourTypeId;
    $data['guestCount'] = $guestCount;
    $data['adult'] = $adult;
    $data['child'] = $child;
    $data['infant'] = $infant;
    $data['guestName'] = $guestName;
    $data['guestEmail'] = $guestEmail;
    $data['guestPhone'] = $guestPhone;

    $data['flightArrival'] = !empty($flightArrival) ? date("Y-m-d H:i:s", strtotime($flightArrival)) : null;
    $data['flightDeparture'] = !empty($flightDeparture) ? date("Y-m-d H:i:s", strtotime($flightDeparture)) : null;
    $data['pickupTime'] = null;
    $data['dropoffTime'] = null;
    $data['pickupLocation'] = $pickupLocation;
    $data['dropoffLocation'] = $dropoffLocation;
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    
    // FIXED: Fixed trailing space typo in key definition
    $data['itineraryInclusion'] = stripslashes(json_encode($itineraryInclusion, true));
    $data['itineraryAdvanceRateList'] = stripslashes(json_encode($itineraryAdvanceRateList, true));
    $data['packageItemList'] = stripslashes(json_encode($packageItemList, true));
    $data['packageRate'] = $packageRate;
    $data['packagePerPersonRate'] = $packagePerPersonRate;
    $data['termsOfPaymentList'] = $termsOfPaymentList;
    $data['status'] = $status;
    $data['modifiedBy'] = 1;
    $data['modified'] = date("Y-m-d H:i:s");
    $data['createdBy'] = 1;
    $data['created'] = date("Y-m-d H:i:s");

    $myQuery = new MyQuery();
    $myQuery->prepare();
    $myQuery->executeQuery("booking", $data, MyQuery::INSERT);

    $event = array();
    $event['title'] = $title;
    $event['label'] = $label;
    $event['description'] = $description;
    $event['startDate'] = !empty($startDate) ? date("Y-m-d H:i:s", strtotime($startDate)) : null;
    $event['endDate'] = !empty($endDate) ? date("Y-m-d H:i:s", strtotime($endDate)) : null;
    $event['backgroundColor'] = $backgroundColor;
    $event['createdBy'] = 1;
    $event['created'] = date("Y-m-d H:i:s");

    $myQuery = new MyQuery();
    $myQuery->prepare();
    $myQuery->executeQuery("tour_events", $event, MyQuery::INSERT);

    // FIXED: Secure fetch using bound parameter values
    $fetchSql = "SELECT * FROM booking WHERE title = :title";
    $stmtFetch = $db->prepare($fetchSql);
    $stmtFetch->execute([':title' => $title]);
    $fetchResult = $stmtFetch->fetchAll(PDO::FETCH_ASSOC);

    // FIXED: Formatted error context to return clean JSON structure tracking
    if (count($fetchResult) == 0) {
        $messageArr['status'] = 'error';
        $messageArr['message'] = 'No Results found after creation.';
        echo safe_json_encode($messageArr);
        return;
    }

    $messageArr['data'] = $fetchResult;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Quotation successfully saved.";
    echo safe_json_encode($messageArr);
?>
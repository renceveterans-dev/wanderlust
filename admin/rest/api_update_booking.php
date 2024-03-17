<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Access-Control-Allow-Origin:*');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);
    $_REQUEST = json_decode($post_data,  true);
   
    $id  = isset($_REQUEST['id']) ? trim($_REQUEST['id']) : 0;
    $title  = isset($_REQUEST['title']) ? $_REQUEST['title']: "title";
    $description = isset($_REQUEST['description']) ? $_REQUEST['description'] : '';
    $label = isset($_REQUEST['label']) ? $_REQUEST['label'] : 'label';
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 1;
    $tourTypeId = isset($_REQUEST['tourTypeId']) ? $_REQUEST['tourTypeId'] : 1;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $itineraryInclusion = isset($_REQUEST['itineraryInclusion']) ? $_REQUEST['itineraryInclusion'] : 1;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList   ']) ? $_REQUEST['itineraryAdvanceRateList   '] : '';
    $itineraryBreakdown = isset($_REQUEST['itineraryBreakdown']) ? $_REQUEST['itineraryBreakdown'] : '';
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : 0;
    $adult = isset($_REQUEST['adult']) ? $_REQUEST['adult'] : 0;
    $child = isset($_REQUEST['child']) ? $_REQUEST['child'] : 0;
    $infant = isset($_REQUEST['infant']) ? $_REQUEST['infant'] : 0;
    $guestName = isset($_REQUEST['guestName']) ? $_REQUEST['guestName'] : '';
    $guestEmail = isset($_REQUEST['guestEmail']) ? $_REQUEST['guestEmail'] : '';
    $guestPhone = isset($_REQUEST['guestPhone']) ? $_REQUEST['guestPhone'] : '';
    $guestList = isset($_REQUEST['guestList']) ? $_REQUEST['guestList'] : '';
    $remarks = isset($_REQUEST['remarks']) ? $_REQUEST['remarks'] : '';
    $status = isset($_REQUEST['status']) ? $_REQUEST['status'] : '';    

    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : 5;
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['endDate'] : 4;

    $flightArrival = isset($_REQUEST['flightArrival']) ? $_REQUEST['flightArrival'] : "";
    $flightDeparture = isset($_REQUEST['flightDeparture']) ? $_REQUEST['flightDeparture'] : "";
    $flightDeparture = isset($_REQUEST['flightDeparture']) ? $_REQUEST['flightDeparture'] : "";
    $pickupTime = isset($_REQUEST['pickupTime']) ? $_REQUEST['pickupTime'] : "";
    $dropoffTime = isset($_REQUEST['dropoffTime']) ? $_REQUEST['dropoffTime'] : "";
    $pickupLocation = isset($_REQUEST['pickupLocation']) ? $_REQUEST['pickupLocation'] : "";
    $dropoffLocation = isset($_REQUEST['dropoffLocation']) ? $_REQUEST['dropoffLocation'] : "";

    $backgroundColor = isset($_REQUEST['backgroundColor']) ? $_REQUEST['backgroundColor'] : "";
    $packageItemList = isset($_REQUEST['packageItemList']) ? $_REQUEST['packageItemList'] : 1;
    $packageRate = isset($_REQUEST['packageNetRate']) ? $_REQUEST['packageNetRate'] : 1;
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'] : 0;
    $termsOfPaymentList = isset($_REQUEST['termsOfPaymentList']) ? $_REQUEST['termsOfPaymentList'] : 0;
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;

    $packageIncome = isset($_REQUEST['packageIncome']) ? $_REQUEST['packageIncome'] : 0;
    $reports = isset($_REQUEST['reports']) ? $_REQUEST['reports'] : "";

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data = array();
    $where = array();

    $data['id'] = $id;
    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data['startDate'] = @date("Y-m-d H:i:s", strtotime($startDate));
    $data['endDate'] = @date("Y-m-d H:i:s", strtotime($endDate));
    $data['backgroundColor'] = $backgroundColor;

    $data['tourCategoryId'] = $tourCategoryId;
    $data['tourTypeId'] = $tourTypeId;

    $data['guestCount'] = $guestCount;
    $data['adult'] = (int) $adult;
    $data['child'] = (int) $child;
    $data['infant'] = (int) $infant;
    $data['guestName'] = $guestName;
    $data['guestEmail'] = $guestEmail;
    $data['guestPhone'] = $guestPhone;

    $data['guestList'] = $guestList;
    $data['remarks'] = $remarks;

    $data['flightArrival'] = @date("Y-m-d H:i:s", strtotime($flightArrival));
    $data['flightDeparture'] = @date("Y-m-d H:i:s", strtotime($flightDeparture));
    $data['pickupTime'] = @date("H:i:s", strtotime($pickupTime));
    $data['dropoffTime'] = @date("H:i:s", strtotime($dropoffTime));
    $data['pickupLocation'] = $pickupLocation;
    $data['dropoffLocation'] = $dropoffLocation;

    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['itineraryInclusion'] = stripslashes(json_encode($itineraryInclusion, true));
    $data['itineraryAdvanceRateList'] = stripslashes(json_encode($itineraryAdvanceRateList, true));
    $data['termsOfPaymentList'] =  stripslashes(json_encode($termsOfPaymentList, true));
    $data['packageItemList'] =  stripslashes(json_encode($packageItemList, true));
    $data['reports'] =  stripslashes(json_encode($reports, true));
    $data['packageIncome'] = (float) $packageIncome;
    $data['packageRate'] = (double) $packageRate;
    $data['packagePerPersonRate'] = (double) $packagePerPersonRate;
    $data['tourCategoryId'] = (int) $tourCategoryId;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");
    $data['status'] = $status;

   // echo safe_json_encode($data);
   
    $where['id'] = $id;

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("booking", $data, MyQuery::UPDATE, $where);

    $sql = "SELECT * FROM booking WHERE id = ". $id." AND title = '".$title."'";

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
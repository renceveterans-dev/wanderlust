<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);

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
    $title  = isset($_REQUEST['title']) ? trim($_REQUEST['title']) : "title";
    $description = isset($_REQUEST['description']) ? trim($_REQUEST['description']) : 'description';
    $label = isset($_REQUEST['label']) ? trim($_REQUEST['label']) : 'label';
    $pickUpLocationList = isset($_REQUEST['pickUpLocationList']) ? $_REQUEST['pickUpLocationList'] : 1;
    $dropOffLocationList = isset($_REQUEST['dropOffLocationList']) ? $_REQUEST['dropOffLocationList'] : 1;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList']) ? $_REQUEST['itineraryAdvanceRateList'] : 1;
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;


/*  $title  = isset($_REQUEST["title"]) ? trim($_REQUEST["title"]) : 'test title';
    $description = isset($_REQUEST["description"]) ? trim($_REQUEST["description"]) : 'test Desc';
    $label = isset($_REQUEST["label"]) ? trim($_REQUEST["label"]) : 'test Desc';
    $cover = isset($_REQUEST["cover"]) ? trim($_REQUEST["cover"]) : 'test';
    $page = isset($_REQUEST["page"]) ? trim($_REQUEST["page"]) : 'test Desc';
    $categoryId = isset($_REQUEST["categoryId"]) ? trim($_REQUEST["categoryId"]) : 1;
    $tourTypeId = isset($_REQUEST["tourTypeId"]) ? trim($_REQUEST["tourTypeId"]) : 1;
    $duration = isset($_REQUEST["duration"]) ? trim($_REQUEST["duration"]) : 'test';
    $cancellation = isset($_REQUEST["cancellation"]) ? trim($_REQUEST["cancellation"]) : 'test Desc';
    $itinerary = isset($_REQUEST["itinerary"]) ? trim($_REQUEST["itinerary"]) : 'test';
    $addon = isset($_REQUEST["addon"]) ? trim($_REQUEST["addon"]) : 'test Desc';
    $notes = isset($_REQUEST["notes"]) ? trim($_REQUEST["notes"]) : 'test';
    $inclusion = isset($_REQUEST["inclusion"]) ? trim($_REQUEST["inclusion"]) : 'test';
    $exclusion = isset($_REQUEST["exclusion"]) ? trim($_REQUEST["exclusion"]) : 'test';
    $pickup = isset($_REQUEST["pickup"]) ? trim($_REQUEST["pickup"]) : 'test';
    $reviews = isset($_REQUEST["reviews"]) ? trim($_REQUEST["reviews"]) : 'test';
    $images = isset($_REQUEST["images"]) ? trim($_REQUEST["images"]) : 'test';
    $rates = isset($_REQUEST["rates"]) ? trim($_REQUEST["rates"]) : 'test';
    $url = isset($_REQUEST["url"]) ? trim($_REQUEST["url"]) : 'test';*/

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data['title'] = $title;
    $data['label'] = $label;
    $data['description'] = $description;
    $data["itineraryAdvanceRateList"] = stripcslashes(json_encode($itineraryAdvanceRateList, true));
    $data['pickUpLocationList'] = stripslashes(json_encode($pickUpLocationList, true));
    $data['dropOffLocationList'] = stripslashes(json_encode($dropOffLocationList, true));
    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['tourCategoryId'] = $tourCategoryId;
    $data['createdBy'] =  1;
    $data['created'] = @date("Y-m-d H:i:s");
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");



/*  $data['title'] = $title;
    $data['description'] = $description;
    $data['label'] = $label;
    $data['cover'] = $cover;

    $data['page'] = $page;
    $data['categoryId'] = $categoryId;
    $data['tourTypeId'] = $tourTypeId;
    $data['duration'] = $duration;
    $data['cancellation'] = $cancellation;
    $data['itinerary'] = $itinerary;
    $data['addon'] = $addon;
    $data['notes'] = $notes;
    $data['inclusion'] = $inclusion;
    $data['exclusion'] = $exclusion;

    $data['pickup'] = $pickup;
    $data['reviews'] = $reviews;
    $data['images'] = $images;
    $data['rates'] = $rates;
    $data['url'] = $url;
*/

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_package", $data, MyQuery::INSERT);

    $sql = "SELECT * FROM tour_package WHERE id >0";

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
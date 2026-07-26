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
    date_default_timezone_set('Asia/Manila');

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS

    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);
    $_REQUEST = json_decode($post_data,  true);

    $id = isset($_POST['id']) ? trim($_POST['id']) : 0;

    $title  = isset($_POST['title']) ? $_POST['title'] : 'test title';
    $description = isset($_POST['description']) ? trim($_POST['description']) : 'test Desc';
    $label = isset($_POST['label']) ? trim($_POST['label']) : 'test Desc';
    $cover = isset($_POST['cover']) ? trim($_POST['cover']) : 'test';
    $page = isset($_POST['page']) ? trim($_POST['page']) : 'test Desc';
    $tourTypeId = isset($_POST['tourTypeId']) ? trim($_POST['tourTypeId']) : 1;
    $duration = isset($_POST['duration']) ? trim($_POST['duration']) : 'test';
    $cancellation = isset($_POST['cancellation']) ? trim($_POST['cancellation']) : 'test Desc';
    $itinerary = isset($_POST['itinerary']) ? trim($_POST['itinerary']) : 'test';
    $addon = isset($_POST['addon']) ? trim($_POST['addon']) : 'test Desc';
    $notes = isset($_POST['notes']) ? trim($_POST['notes']) : 'test';
    $inclusion = isset($_POST['inclusion']) ? trim($_POST['inclusion']) : 'test';
    $exclusion = isset($_POST['exclusion']) ? trim($_POST['exclusion']) : 'test';
    $pickup = isset($_POST['pickup']) ? trim($_POST['pickup']) : 'test';
    $reviews = isset($_POST['reviews']) ? trim($_POST['reviews']) : 'test';
    $images = isset($_POST['images']) ? trim($_POST['images']) : 'test';
    $rates = isset($_POST['rates']) ? trim($_POST['rates']) : 'test';
    $url = isset($_POST['url']) ? trim($_POST['url']) : 'test';
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data['title'] = $title;
    $data['description'] = $description;
    $data['label'] = $label;
    $data['cover'] = $cover;

    $data['page'] = $page;
    $data['tourCategoryId'] = $tourCategoryId;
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
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");

    $where['id'] = $id;
    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery('tour_package', $data, MyQuery::UPDATE_V2, $where);


    $sql = 'SELECT * FROM tour_package WHERE id >0';

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo '0 No Results';
        return;
    }

    $messageArr['data'] = $result;
    $messageArr['posted'] = $data;
    $messageArr['id'] =  $id;
    echo safe_json_encode( $messageArr);
        
 

?>
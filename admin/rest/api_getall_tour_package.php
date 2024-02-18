<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);
    header('Content-Type: multipart/form-data; charset=UTF-8');
    header('Access-Control-Allow-Origin:*');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();


    $sql = "SELECT tp.*, tt.title as 'tourType', tc.title as 'tourCategory' FROM tour_package as tp LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId WHERE tp.id > 0 AND tp.deleted = 0";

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
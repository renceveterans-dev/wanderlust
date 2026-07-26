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
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $specialTourArr = array();


    $sql = "SELECT * FROM special_tour WHERE id > 0 AND deleted = 0 ORDER BY id DESC";
    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    foreach($result as $key=>$item) {
        // do stuff
        $specialTour = array();
        $specialTour = $item;
    
        $sql = "SELECT guest_count, rate_per_pax FROM special_tour_rates WHERE specialTourId = ".$item['id']."  AND deleted = 0 ORDER BY id DESC";
        $statement = $db->query($sql); 
        $result2 = $statement ->fetchAll();
        $specialTour['rates'] = $result2;
        $specialTourArr[] = $specialTour;


    }

    $data = $specialTourArr;
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>
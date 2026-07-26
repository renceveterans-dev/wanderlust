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


    $sql = 'SELECT ts.id, tsr.id as "transportationId", ts.title, ts.description, ts.label, ts.source, ts.destination, ts.tourCategoryId, tsr.rate, tsr.rate_per_hour, vt.title as vehicle_type FROM transportation_service as ts LEFT JOIN transportation_service_rate as tsr ON ts.id = tsr.transportation_service_id LEFT JOIN vehicle_type as vt ON vt.id = tsr.vehicle_type_id WHERE ts.deleted = 0';

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['error_msg'] = "0 Results";
        echo safe_json_encode( $messageArr);
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>
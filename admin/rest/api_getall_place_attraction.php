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


    $sql = 'SELECT pa.id, pa.id as "attractionId", pa.title, pa.description, pa.label, pa.entranceFee_local, pa.entranceFee_foreign, 
            pa.parkingFee, pa.environmentalFee, pa.categoryId, pa.locationId, pa.notes, pl.title as location, pa.code FROM place_attraction as pa 
            LEFT JOIN place_location as pl ON pa.locationId = pl.id WHERE pa.id >0 AND pa.deleted = 0';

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
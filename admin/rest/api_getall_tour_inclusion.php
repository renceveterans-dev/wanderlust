<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);
    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT td.id, ti.id as `tourInclusionId`, ti.title, ti.description, ti.label, pa.id as `attractionId`, pa.title as 'attractionName', tc.id as `tourCategoryId`,  tc.title as `tourCategoryName`, td.isGeneral, ti.orderBy, ti.created, ti.deleted FROM tour_inclusionDetails as td LEFT JOIN tour_inclusion as ti ON td.tourInclusionId =  ti.id LEFT JOIN place_attraction as pa ON td.tourAttractionId = pa.id LEFT JOIN tour_category as tc ON td.tourCategoryId = tc.id ORDER BY ti.orderBy  ASC";
    //$sql = "SELECT * FROM tour_inclusion WHERE id > 0 AND deleted = 0 ORDER BY orderBy ASC";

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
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
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);
    $_REQUEST = json_decode($post_data,  true);

    $id  = isset($_REQUEST["id"]) ? trim($_REQUEST["id"]) : 1;
   
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();


     try{

        $sql = "DELETE FROM place_attraction WHERE id = ".$id."";

        $statement =  $obj -> prepare($sql);
    
        $result = $statement -> execute();
        
        if(!$result){
             echo $sql;
        }

        $sql2 = "SELECT * FROM tour_package WHERE id > 0";

        $statement2 = $db->query($sql2); 
        $result2 = $statement2 ->fetchAll();

        if(count($result2) == 0 ){
            echo "0 No Results";
            return;
        }

        $data = $result2;
        $messageArr['data'] = $data;
        echo safe_json_encode( $messageArr);
    
    
    }catch(Exception $e){
        echo $sql."\n".$e;
       
    }


?>
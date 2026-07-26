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

    try {

        $database = new Connection();
        $db = $database->openConnection();

        $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;
        $search = isset($_GET['search']) ? trim($_GET['search']) : '';

        $tourTypeId = isset($_GET['tourTypeId']) ? (int) $_GET['tourTypeId'] : 0;
        $tourCategoryId = isset($_GET['tourCategoryId']) ? (int) $_GET['tourCategoryId'] : 0;

        if ($page < 1) {
            $page = 1;
        }

        if ($limit < 1) {
            $limit = 10;
        }

        $offset = ($page - 1) * $limit;

        $whereSql = "WHERE tp.id > 0 AND tp.deleted = 0";
        $params = array();

        if ($search !== '') {
            $whereSql .= " AND (
                CAST(tp.id AS CHAR) LIKE :search
                OR tp.title LIKE :search
                OR tp.description LIKE :search
                OR tt.title LIKE :search
                OR tc.title LIKE :search
            )";

            $params[':search'] = '%' . $search . '%';
        }

        if ($tourTypeId > 0) {
            $whereSql .= " AND tp.tourTypeId = :tourTypeId";
            $params[':tourTypeId'] = $tourTypeId;
        }

        if ($tourCategoryId > 0) {
            $whereSql .= " AND tp.tourCategoryId = :tourCategoryId";
            $params[':tourCategoryId'] = $tourCategoryId;
        }

        $countSql = "SELECT COUNT(*) as total
                    FROM tour_package as tp
                    LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId
                    LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId
                    $whereSql";

        $countStatement = $db->prepare($countSql);

        foreach ($params as $key => $value) {
            if ($key == ':tourTypeId' || $key == ':tourCategoryId') {
                $countStatement->bindValue($key, $value, PDO::PARAM_INT);
            } else {
                $countStatement->bindValue($key, $value, PDO::PARAM_STR);
            }
        }

        $countStatement->execute();
        $totalRows = $countStatement->fetch(PDO::FETCH_ASSOC)['total'];

        $totalPages = ceil($totalRows / $limit);

        $sql = "SELECT 
                    tp.*, 
                    tt.title as tourType, 
                    tc.title as tourCategory
                FROM tour_package as tp
                LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId
                LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId
                $whereSql
                ORDER BY tp.id DESC
                LIMIT :limit OFFSET :offset";

        $statement = $db->prepare($sql);

        foreach ($params as $key => $value) {
            if ($key == ':tourTypeId' || $key == ':tourCategoryId') {
                $statement->bindValue($key, $value, PDO::PARAM_INT);
            } else {
                $statement->bindValue($key, $value, PDO::PARAM_STR);
            }
        }

        $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
        $statement->bindValue(':offset', $offset, PDO::PARAM_INT);

        $statement->execute();

        $result = $statement->fetchAll(PDO::FETCH_ASSOC);

        $messageArr['success'] = true;
        $messageArr['data'] = $result;
        $messageArr['pagination'] = array(
            'current_page' => $page,
            'limit' => $limit,
            'total_rows' => (int) $totalRows,
            'total_pages' => (int) $totalPages
        );

        $messageArr['filters'] = array(
            'search' => $search,
            'tourTypeId' => $tourTypeId,
            'tourCategoryId' => $tourCategoryId
        );

        echo safe_json_encode($messageArr);

    } catch (Exception $e) {

        echo json_encode(array(
            'success' => false,
            'message' => $e->getMessage()
        ));

    }


    // set_time_limit(0);
    // ini_set('allow_url_fopen', 1);
    // ini_set('display_errors', 1);

    // header('Content-Type: application/json');
    // header('Access-Control-Allow-Origin:*');

    // date_default_timezone_set("Asia/Manila");

    // include_once 'database/configuration.php';
    // include_once 'database/connection.php';
    // include_once 'utils/general_functions.php';
    // include_once 'utils/myquery.php';

    // $messageArr = array();

    // try {

    //     $database = new Connection();
    //     $db = $database->openConnection();

    //     $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
    //     $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;
    //     $search = isset($_GET['search']) ? trim($_GET['search']) : '';

    //     if ($page < 1) {
    //         $page = 1;
    //     }

    //     if ($limit < 1) {
    //         $limit = 10;
    //     }

    //     $offset = ($page - 1) * $limit;

    //     $whereSql = "WHERE tp.id > 0 AND tp.deleted = 0";
    //     $params = array();

    //     if ($search !== '') {
    //         $whereSql .= " AND (
    //             CAST(tp.id AS CHAR) LIKE :search
    //             OR tp.title LIKE :search
    //             OR tp.description LIKE :search
    //             OR tt.title LIKE :search
    //             OR tc.title LIKE :search
    //         )";

    //         $params[':search'] = '%' . $search . '%';
    //     }

    //     // Count total records
    //     $countSql = "SELECT COUNT(*) as total
    //                 FROM tour_package as tp
    //                 LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId
    //                 LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId
    //                 $whereSql";

    //     $countStatement = $db->prepare($countSql);

    //     foreach ($params as $key => $value) {
    //         $countStatement->bindValue($key, $value, PDO::PARAM_STR);
    //     }

    //     $countStatement->execute();
    //     $totalRows = $countStatement->fetch(PDO::FETCH_ASSOC)['total'];

    //     $totalPages = ceil($totalRows / $limit);

    //     // Get paginated data
    //     $sql = "SELECT 
    //                 tp.*, 
    //                 tt.title as tourType, 
    //                 tc.title as tourCategory
    //             FROM tour_package as tp
    //             LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId
    //             LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId
    //             $whereSql
    //             ORDER BY tp.id DESC
    //             LIMIT :limit OFFSET :offset";

    //     $statement = $db->prepare($sql);

    //     foreach ($params as $key => $value) {
    //         $statement->bindValue($key, $value, PDO::PARAM_STR);
    //     }

    //     $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
    //     $statement->bindValue(':offset', $offset, PDO::PARAM_INT);

    //     $statement->execute();

    //     $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    //     $messageArr['success'] = true;
    //     $messageArr['data'] = $result;
    //     $messageArr['pagination'] = array(
    //         'current_page' => $page,
    //         'limit' => $limit,
    //         'total_rows' => (int) $totalRows,
    //         'total_pages' => (int) $totalPages,
    //         'search' => $search
    //     );

    //     echo safe_json_encode($messageArr);

    // } catch (Exception $e) {

    //     echo json_encode(array(
    //         'success' => false,
    //         'message' => $e->getMessage()
    //     ));

    // }

    // set_time_limit(0);
    // ini_set('allow_url_fopen',1);
    // ini_set('display_errors',1);
    // header('Content-Type: application/json');
    // header('Access-Control-Allow-Origin:*');
    // date_default_timezone_set("Asia/Manila");

    // include_once 'database/configuration.php';
    // include_once 'database/connection.php';
    // include_once 'utils/general_functions.php';
    // include_once 'utils/myquery.php';

    // $messageArr = array();
    // $database = new Connection();
    // $db = $database->openConnection();


    // $sql = "SELECT tp.*, tt.title as 'tourType', tc.title as 'tourCategory' FROM tour_package as tp LEFT JOIN tour_type as tt ON tt.id = tp.tourTypeId LEFT JOIN tour_category as tc ON tc.id = tp.tourCategoryId WHERE tp.id > 0 AND tp.deleted = 0";

    // $statement = $db->query($sql); 
    // $result = $statement ->fetchAll();

    // if(count($result) == 0 ){
    //     echo "0 No Results";
    //     return;
    // }

    // $data = $result;
    // $messageArr['data'] = $data;
    // echo safe_json_encode( $messageArr);
        
 

?>
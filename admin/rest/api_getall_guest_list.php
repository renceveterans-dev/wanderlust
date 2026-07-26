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

    try {
        $database = new Connection();
        $db = $database->openConnection();
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // 1. Capture dynamic URL parameters with default fallbacks
        $search = isset($_GET['search']) ? trim($_GET['search']) : '';
        $page   = isset($_GET['page']) ? (int) $_GET['page'] : 1;
        $limit  = 50; // Enforced constraint: 50 records per page

        if ($page < 1) {
            $page = 1;
        }

        // Calculate database offset index position
        $offset = ($page - 1) * $limit;

        // Base query conditions mapping active entries
        $whereSql = "WHERE `deleted` = 0";
        $bindParams = array();

        // 2. Inject conditional search constraints
        if ($search !== '') {
            $whereSql .= " AND (
                `firstname` LIKE :search 
                OR `LastName` LIKE :search 
                OR `email` LIKE :search 
                OR `contactNumber` LIKE :search 
                OR `address` LIKE :search
            )";
            $bindParams[':search'] = '%' . $search . '%';
        }

        // 3. Execute count inquiry to determine pagination properties
        $countSql = "SELECT COUNT(*) as total FROM guest_list $whereSql";
        $countStatement = $db->prepare($countSql);
        $countStatement->execute($bindParams);
        
        $totalRows = (int) $countStatement->fetch(PDO::FETCH_ASSOC)['total'];
        $totalPages = ceil($totalRows / $limit);

        // 4. Retrieve page-segmented rows from table dataset
        $sql = "SELECT * FROM guest_list 
                $whereSql 
                ORDER BY `id` DESC 
                LIMIT :limit OFFSET :offset";

        $statement = $db->prepare($sql);

        // Bind matching string search tokens if populated
        foreach ($bindParams as $key => $value) {
            $statement->bindValue($key, $value, PDO::PARAM_STR);
        }

        // Enforce data types explicitly for safe limit constraints mapping
        $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
        $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
        $statement->execute();

        $result = $statement->fetchAll(PDO::FETCH_ASSOC);

        // 5. Structure API JSON response payload
        echo json_encode([
            "success" => true,
            "data" => $result,
            "pagination" => [
                "current_page" => $page,
                "limit"        => $limit,
                "total_rows"   => $totalRows,
                "total_pages"  => $totalPages,
                "search"       => $search
            ]
        ]);

    } catch (Throwable $e) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "error" => true,
            "message" => $e->getMessage(),
            "file" => $e->getFile(),
            "line" => $e->getLine()
        ]);
    }
?>
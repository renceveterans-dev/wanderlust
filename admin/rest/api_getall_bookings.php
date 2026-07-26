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

    $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;
    $search = isset($_GET['search']) ? trim($_GET['search']) : '';
    $tourCategoryId = isset($_GET['tourCategoryId']) ? (int) $_GET['tourCategoryId'] : 0;
    // Capture the filter option from your frontend dashboard selection list
    $filterId = isset($_GET['filterId']) ? (int) $_GET['filterId'] : 0; 

    if ($page < 1) {
        $page = 1;
    }

    if ($limit < 1) {
        $limit = 10;
    }

    $offset = ($page - 1) * $limit;

    $whereSql = "WHERE id > 0 AND deleted = 0";
    $params = array();

    if ($tourCategoryId > 0) {
        $whereSql .= " AND tourCategoryId = :tourCategoryId";
        $params[':tourCategoryId'] = $tourCategoryId;
    }

    if ($search != '') {
        $whereSql .= " AND (
            id LIKE :search OR
            guestName LIKE :search OR
            guestEmail LIKE :search OR
            title LIKE :search
        )";

        $params[':search'] = '%' . $search . '%';
    }

    // ==================================================
    // IMPLEMENT ADDITIONAL FILTER AND SORT LOGIC
    // ==================================================
    $orderBySql = "ORDER BY id DESC"; // Default fallback order sorting

    switch ($filterId) {
        case 1: // Upcoming Tour: Today's date and onward (Future)
            $whereSql .= " AND DATE(startDate) >= CURDATE()";
            $orderBySql = "ORDER BY startDate ASC"; // Closest upcoming tour appears first
            break;

        case 2: // Date of Tour: Just sort everything by tour date
            $orderBySql = "ORDER BY startDate ASC";
            break;

        case 3: // Date booked: Sort by record creation timestamp
            $orderBySql = "ORDER BY created DESC";
            break;

        case 4: // Date modified: Sort by last time saved
            $orderBySql = "ORDER BY modified DESC";
            break;

        case 5: // Past Booking: Any tour that completed before today
            $whereSql .= " AND DATE(startDate) < CURDATE()";
            $orderBySql = "ORDER BY startDate DESC"; // Most recently completed tour appears first
            break;

        default: // All (0)
            $orderBySql = "ORDER BY id DESC";
            break;
    }
    // ==================================================

    $countSql = "SELECT COUNT(*) as total 
                FROM booking 
                $whereSql";

    $countStatement = $db->prepare($countSql);

    foreach ($params as $key => $value) {
        if ($key == ':tourCategoryId') {
            $countStatement->bindValue($key, $value, PDO::PARAM_INT);
        } else {
            $countStatement->bindValue($key, $value, PDO::PARAM_STR);
        }
    }

    $countStatement->execute();
    $totalRows = $countStatement->fetch(PDO::FETCH_ASSOC)['total'];
    $totalPages = ceil($totalRows / $limit);

    // Injected dynamic $orderBySql sorting variable cleanly here
    $sql = "SELECT * FROM booking 
            $whereSql
            $orderBySql 
            LIMIT :limit OFFSET :offset";

    $statement = $db->prepare($sql);

    foreach ($params as $key => $value) {
        if ($key == ':tourCategoryId') {
            $statement->bindValue($key, $value, PDO::PARAM_INT);
        } else {
            $statement->bindValue($key, $value, PDO::PARAM_STR);
        }
    }

    $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
    $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
    $statement->execute();

    $result = $statement->fetchAll(PDO::FETCH_ASSOC);

    // ==================================================
    // DYNAMIC MULTI-ROW PROCESSING LOOP
    // ==================================================
    foreach ($result as &$booking) {
        $termsString = isset($booking['termsOfPaymentList']) ? $booking['termsOfPaymentList'] : '';
        $termsArray = json_decode($termsString, true);

        $bookingStatus = 'Pending'; 
        $bookingStatusMessage = ''; 

        if (!empty($termsArray) && is_array($termsArray)) {
            foreach ($termsArray as $term) {
                if (isset($term['status']) && strtolower(trim($term['status'])) === 'paid') {
                    $bookingStatus = 'Confirmed';
                    $bookingStatusMessage = $term['title'] . ' is paid.'; 
                    break; 
                }
            }
        }

        $booking['bookingStatus'] = $bookingStatus;
        $booking['bookingStatusMessage'] = $bookingStatusMessage;
    }
    unset($booking); 

    $messageArr['data'] = $result;
    $messageArr['pagination'] = array(
        'current_page' => $page,
        'limit' => $limit,
        'total_rows' => (int) $totalRows,
        'total_pages' => (int) $totalPages,
        'search' => $search,
        'tourCategoryId' => $tourCategoryId,
        'filterId' => $filterId // Sending back filterId to keep frontend states tracked
    );

    echo safe_json_encode($messageArr);

?>